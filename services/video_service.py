import os
import tempfile

os.environ.setdefault("KMP_DUPLICATE_LIB_OK", "TRUE")

import cv2
import torch
from torchvision import transforms

from services.image_service import DEVICE, get_model

MAX_VIDEO_FRAMES_ANALYZED = int(os.getenv("MAX_VIDEO_FRAMES_ANALYZED", "60"))
FRAME_SAMPLE_INTERVAL = int(os.getenv("FRAME_SAMPLE_INTERVAL", "10"))

transform = transforms.Compose([
    transforms.ToPILImage(),
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])


def predict_video(contents: bytes):
    active_model = get_model()
    video_path = None

    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".mp4") as tmp:
            tmp.write(contents)
            video_path = tmp.name

        cap = cv2.VideoCapture(video_path)
        predictions = []
        confidences = []
        frame_count = 0

        while True:
            ret, frame = cap.read()
            if not ret:
                break

            if frame_count % FRAME_SAMPLE_INTERVAL == 0:
                frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                image = transform(frame_rgb).unsqueeze(0).to(DEVICE)

                with torch.no_grad():
                    output = active_model(image)
                    probs = torch.softmax(output, dim=1)
                    confidence, pred = torch.max(probs, 1)
                    predictions.append(pred.item())
                    confidences.append(float(confidence.item()))

                if len(predictions) >= MAX_VIDEO_FRAMES_ANALYZED:
                    break

            frame_count += 1

        cap.release()

        if len(predictions) == 0:
            return {"error": "No frames processed"}

        fake_count = predictions.count(0)
        real_count = predictions.count(1)
        final_label = "Fake" if fake_count > real_count else "Real"
        majority_confidence = max(fake_count, real_count) / len(predictions)
        mean_model_confidence = sum(confidences) / len(confidences)
        confidence = (majority_confidence + mean_model_confidence) / 2

        return {
            "prediction": final_label,
            "confidence": round(confidence, 6),
            "frames_analyzed": len(predictions),
            "total_frames_read": frame_count,
            "model_device": DEVICE
        }
    finally:
        try:
            cap.release()
        except UnboundLocalError:
            pass
        if video_path and os.path.exists(video_path):
            os.remove(video_path)
