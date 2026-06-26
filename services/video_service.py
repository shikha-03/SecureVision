import os
import tempfile

os.environ.setdefault("KMP_DUPLICATE_LIB_OK", "TRUE")

import cv2
import torch
from torchvision import transforms

from services.image_service import DEVICE, get_model

transform = transforms.Compose([
    transforms.ToPILImage(),
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])


def predict_video(file):
    active_model = get_model()
    video_path = None

    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".mp4") as tmp:
            tmp.write(file.read())
            video_path = tmp.name

        cap = cv2.VideoCapture(video_path)
        predictions = []
        frame_count = 0

        while True:
            ret, frame = cap.read()
            if not ret:
                break

            if frame_count % 10 == 0:
                frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                image = transform(frame_rgb).unsqueeze(0).to(DEVICE)

                with torch.no_grad():
                    output = active_model(image)
                    probs = torch.softmax(output, dim=1)
                    _, pred = torch.max(probs, 1)
                    predictions.append(pred.item())

            frame_count += 1

        cap.release()

        if len(predictions) == 0:
            return {"error": "No frames processed"}

        fake_count = predictions.count(0)
        real_count = predictions.count(1)
        final_label = "Fake" if fake_count > real_count else "Real"
        confidence = max(fake_count, real_count) / len(predictions)

        return {
            "prediction": final_label,
            "confidence": confidence,
            "frames_analyzed": len(predictions)
        }
    finally:
        if video_path and os.path.exists(video_path):
            os.remove(video_path)
