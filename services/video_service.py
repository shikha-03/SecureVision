import os
import tempfile
import time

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


def _sync_device():
    if DEVICE == "cuda":
        torch.cuda.synchronize()


def predict_video_with_timings(contents: bytes):
    timings = {}

    started_at = time.perf_counter()
    active_model = get_model()
    timings["model_get_ms"] = (time.perf_counter() - started_at) * 1000

    video_path = None
    cap = None

    try:
        started_at = time.perf_counter()
        with tempfile.NamedTemporaryFile(delete=False, suffix=".mp4") as tmp:
            tmp.write(contents)
            video_path = tmp.name
        timings["temp_write_ms"] = (time.perf_counter() - started_at) * 1000

        started_at = time.perf_counter()
        cap = cv2.VideoCapture(video_path)
        timings["video_open_ms"] = (time.perf_counter() - started_at) * 1000
        predictions = []
        confidences = []
        frame_count = 0
        frame_read_ms = 0.0
        preprocess_ms = 0.0
        inference_ms = 0.0

        while True:
            started_at = time.perf_counter()
            ret, frame = cap.read()
            frame_read_ms += (time.perf_counter() - started_at) * 1000
            if not ret:
                break

            if frame_count % FRAME_SAMPLE_INTERVAL == 0:
                started_at = time.perf_counter()
                frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                image = transform(frame_rgb).unsqueeze(0).to(DEVICE)
                preprocess_ms += (time.perf_counter() - started_at) * 1000

                _sync_device()
                started_at = time.perf_counter()
                with torch.inference_mode():
                    output = active_model(image)
                _sync_device()
                inference_ms += (time.perf_counter() - started_at) * 1000

                probs = torch.softmax(output, dim=1)
                confidence, pred = torch.max(probs, 1)
                predictions.append(pred.item())
                confidences.append(float(confidence.item()))

                if len(predictions) >= MAX_VIDEO_FRAMES_ANALYZED:
                    break

            frame_count += 1

        cap.release()
        timings["frame_read_ms"] = frame_read_ms
        timings["preprocess_ms"] = preprocess_ms
        timings["inference_ms"] = inference_ms

        if len(predictions) == 0:
            return {"error": "No frames processed"}, timings

        started_at = time.perf_counter()
        fake_count = predictions.count(0)
        real_count = predictions.count(1)
        final_label = "Fake" if fake_count > real_count else "Real"
        majority_confidence = max(fake_count, real_count) / len(predictions)
        mean_model_confidence = sum(confidences) / len(confidences)
        confidence = (majority_confidence + mean_model_confidence) / 2

        result = {
            "prediction": final_label,
            "confidence": round(confidence, 6),
            "frames_analyzed": len(predictions),
            "total_frames_read": frame_count,
            "model_device": DEVICE
        }
        timings["postprocess_ms"] = (time.perf_counter() - started_at) * 1000
        return result, timings
    finally:
        if cap is not None:
            cap.release()
        if video_path and os.path.exists(video_path):
            cleanup_started_at = time.perf_counter()
            os.remove(video_path)
            timings["cleanup_ms"] = (time.perf_counter() - cleanup_started_at) * 1000


def predict_video(contents: bytes):
    result, _ = predict_video_with_timings(contents)
    return result
