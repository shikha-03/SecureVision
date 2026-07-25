from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
import os

from services.image_service import predict_image
from services.video_service import predict_video

from database import engine, Base, SessionLocal
from models.user import User

from pydantic import BaseModel

from auth.auth import (
    hash_password,
    verify_password,
    create_access_token
)

app = FastAPI(title="DeepGuard API")

Base.metadata.create_all(bind=engine)


# =========================
# MODELS
# =========================

class SignupModel(BaseModel):

    name: str
    email: str
    password: str


class LoginModel(BaseModel):

    email: str
    password: str


# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in os.getenv(
            "FRONTEND_ORIGINS",
            ",".join([
                "http://127.0.0.1:5173",
                "http://localhost:5173",
                "https://secure-vision-liard.vercel.app",
                "https://secure-vision-he6vycq0k-shikha-yadavs-projects.vercel.app",
            ])
        ).split(",")
        if origin.strip()
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# ROOT
# =========================

@app.get("/")
def root():

    return {
        "message": "DeepGuard API is running"
    }


# =========================
# IMAGE PREDICTION
# =========================

@app.post("/predict/image")
async def predict_image_api(file: UploadFile = File(...)):

    try:
        contents = await file.read()

        image = Image.open(io.BytesIO(contents)).convert("RGB")

        result = predict_image(image)

        return result
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e)) from e
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Image prediction failed: {e}") from e


# =========================
# VIDEO PREDICTION
# =========================

@app.post("/predict/video")
async def predict_video_api(file: UploadFile = File(...)):

    try:
        result = predict_video(file.file)

        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])

        return result
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e)) from e
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Video prediction failed: {e}") from e


# =========================
# SIGNUP
# =========================

@app.post("/auth/signup")
def signup(user: SignupModel):

    try:

        db = SessionLocal()

        existing_user = db.query(User).filter(
            User.email == user.email
        ).first()

        if existing_user:

            return {
                "message": "Email already exists"
            }

        hashed_password = hash_password(
            user.password
        )

        new_user = User(
            name=user.name,
            email=user.email,
            password=hashed_password
        )

        db.add(new_user)

        db.commit()

        db.refresh(new_user)

        return {
            "message": "User created successfully"
        }

    except Exception as e:

        return {
            "error": str(e)
        }


# =========================
# LOGIN
# =========================

@app.post("/auth/login")
def login(user: LoginModel):

    try:

        db = SessionLocal()

        existing_user = db.query(User).filter(
            User.email == user.email
        ).first()

        if not existing_user:

            return {
                "message": "User not found"
            }

        password_correct = verify_password(
            user.password,
            existing_user.password
        )

        if not password_correct:

            return {
                "message": "Incorrect password"
            }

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

    except Exception as e:

        return {
            "error": str(e)
        }
