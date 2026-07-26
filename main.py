from fastapi import FastAPI, HTTPException, UploadFile, File, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
import os
import logging
import time
from collections import defaultdict, deque
from sqlalchemy.orm import Session
from starlette.requests import Request
from starlette.responses import Response
from pydantic import BaseModel, EmailStr, Field

from services.image_service import get_model_status, predict_image
from services.video_service import predict_video

from database import engine, Base, SessionLocal
from models.user import User

from auth.auth import (
    hash_password,
    verify_password,
    create_access_token
)

logger = logging.getLogger("securevision")
logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"))

MAX_IMAGE_BYTES = int(os.getenv("MAX_IMAGE_BYTES", str(10 * 1024 * 1024)))
MAX_VIDEO_BYTES = int(os.getenv("MAX_VIDEO_BYTES", str(100 * 1024 * 1024)))
ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp"}
ALLOWED_VIDEO_TYPES = {"video/mp4", "video/quicktime", "video/x-msvideo", "video/webm"}
RATE_LIMIT_WINDOW_SECONDS = int(os.getenv("RATE_LIMIT_WINDOW_SECONDS", "60"))
RATE_LIMIT_MAX_REQUESTS = int(os.getenv("RATE_LIMIT_MAX_REQUESTS", "30"))
DEFAULT_FRONTEND_ORIGINS = ",".join([
    "http://127.0.0.1:5173",
    "http://localhost:5173",
    "https://secure-vision-liard.vercel.app",
    "https://secure-vision-he6vycq0k-shikha-yadavs-projects.vercel.app",
    "https://secure-vision-9uzfg6clb-shikha-yadavs-projects.vercel.app",
])
DEFAULT_FRONTEND_ORIGIN_REGEX = (
    r"https://secure-vision(?:-[a-z0-9-]+)?(?:-shikha-yadavs-projects)?\.vercel\.app"
)
rate_limit_store = defaultdict(deque)

app = FastAPI(title="SecureVision API")

Base.metadata.create_all(bind=engine)


# =========================
# MODELS
# =========================

class SignupModel(BaseModel):

    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class LoginModel(BaseModel):

    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in os.getenv("FRONTEND_ORIGINS", DEFAULT_FRONTEND_ORIGINS).split(",")
        if origin.strip()
    ],
    allow_origin_regex=os.getenv("FRONTEND_ORIGIN_REGEX", DEFAULT_FRONTEND_ORIGIN_REGEX),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response: Response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


# =========================
# ROOT
# =========================

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


async def read_upload(file: UploadFile, allowed_types: set[str], max_bytes: int) -> bytes:
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail="Unsupported file type. Please upload a supported image or video.",
        )

    contents = await file.read()

    if not contents:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    if len(contents) > max_bytes:
        max_mb = max_bytes // (1024 * 1024)
        raise HTTPException(status_code=413, detail=f"File is too large. Maximum size is {max_mb} MB.")

    return contents


def enforce_rate_limit(request: Request):
    client_ip = request.client.host if request.client else "unknown"
    key = f"{client_ip}:{request.url.path}"
    now = time.monotonic()
    requests = rate_limit_store[key]

    while requests and now - requests[0] > RATE_LIMIT_WINDOW_SECONDS:
        requests.popleft()

    if len(requests) >= RATE_LIMIT_MAX_REQUESTS:
        raise HTTPException(status_code=429, detail="Too many requests. Please wait and try again.")

    requests.append(now)

@app.get("/")
def root():

    return {
        "message": "SecureVision API is running"
    }


@app.get("/health")
def health():
    return {
        "status": "ok",
        "model": get_model_status()
    }


# =========================
# IMAGE PREDICTION
# =========================

@app.post("/predict/image")
async def predict_image_api(request: Request, file: UploadFile = File(...)):

    try:
        enforce_rate_limit(request)
        contents = await read_upload(file, ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES)

        image = Image.open(io.BytesIO(contents)).convert("RGB")

        result = predict_image(image)

        return result
    except RuntimeError as e:
        logger.exception("Image model error")
        raise HTTPException(status_code=503, detail=str(e)) from e
    except HTTPException:
        raise
    except Exception as e:
        logger.exception("Image prediction failed")
        raise HTTPException(status_code=400, detail=f"Image prediction failed: {e}") from e


# =========================
# VIDEO PREDICTION
# =========================

@app.post("/predict/video")
async def predict_video_api(request: Request, file: UploadFile = File(...)):

    try:
        enforce_rate_limit(request)
        contents = await read_upload(file, ALLOWED_VIDEO_TYPES, MAX_VIDEO_BYTES)

        result = predict_video(contents)

        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])

        return result
    except RuntimeError as e:
        logger.exception("Video model error")
        raise HTTPException(status_code=503, detail=str(e)) from e
    except HTTPException:
        raise
    except Exception as e:
        logger.exception("Video prediction failed")
        raise HTTPException(status_code=400, detail=f"Video prediction failed: {e}") from e


# =========================
# SIGNUP
# =========================

@app.post("/auth/signup", status_code=status.HTTP_201_CREATED)
def signup(user: SignupModel, request: Request, db: Session = Depends(get_db)):

    try:
        enforce_rate_limit(request)
        email = user.email.lower().strip()
        existing_user = db.query(User).filter(
            User.email == email
        ).first()

        if existing_user:
            raise HTTPException(status_code=409, detail="Email already exists")

        hashed_password = hash_password(
            user.password
        )

        new_user = User(
            name=user.name.strip(),
            email=email,
            password=hashed_password
        )

        db.add(new_user)

        db.commit()

        db.refresh(new_user)

        return {
            "message": "User created successfully"
        }

    except HTTPException:
        raise
    except Exception as e:
        logger.exception("Signup failed")
        raise HTTPException(status_code=500, detail="Signup failed. Please try again.") from e


# =========================
# LOGIN
# =========================

@app.post("/auth/login")
def login(user: LoginModel, request: Request, db: Session = Depends(get_db)):

    try:
        enforce_rate_limit(request)
        email = user.email.lower().strip()
        existing_user = db.query(User).filter(
            User.email == email
        ).first()

        if not existing_user:
            raise HTTPException(status_code=401, detail="Invalid email or password")

        password_correct = verify_password(
            user.password,
            existing_user.password
        )

        if not password_correct:
            raise HTTPException(status_code=401, detail="Invalid email or password")

        access_token = create_access_token(
            data={
                "email": existing_user.email
            }
        )

        return {
            "message": "Login successful",
            "token": access_token,
            "name": existing_user.name,
            "email": existing_user.email
        }

    except HTTPException:
        raise
    except Exception as e:
        logger.exception("Login failed")
        raise HTTPException(status_code=500, detail="Login failed. Please try again.") from e
