from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io

from services.image_service import predict_image
from services.video_service import predict_video

app = FastAPI(title="DeepGuard API")

# 👇 ADD THIS BLOCK RIGHT HERE
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "DeepGuard API is running"}

@app.post("/predict/image")
async def predict_image_api(file: UploadFile = File(...)):
    contents = await file.read()
    image = Image.open(io.BytesIO(contents)).convert("RGB")
    result = predict_image(image)
    return result

@app.post("/predict/video")
async def predict_video_api(file: UploadFile = File(...)):
    result = predict_video(file.file)
    return result
