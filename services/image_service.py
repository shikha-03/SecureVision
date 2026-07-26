from pathlib import Path
import os
import inspect
import time

os.environ.setdefault("KMP_DUPLICATE_LIB_OK", "TRUE")

import torch
from PIL import Image
from torchvision import transforms

from models.deepfake_model import DeepfakeDetector

DEVICE = "cuda" if torch.cuda.is_available() else "cpu"
WEIGHTS_PATH = Path(os.getenv("MODEL_WEIGHTS_PATH", "weights/model_best.pth")).resolve()

model = None
model_error = None

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])


def get_model():
    global model, model_error

    if model is not None:
        return model

    if not WEIGHTS_PATH.exists():
        model_error = f"Trained model not found. Place model_best.pth at {WEIGHTS_PATH}."
        raise RuntimeError(model_error)

    try:
        loaded_model = DeepfakeDetector(pretrained=False).to(DEVICE)
        torch_load_kwargs = {"map_location": DEVICE}
        if "weights_only" in inspect.signature(torch.load).parameters:
            torch_load_kwargs["weights_only"] = True
        loaded_model.load_state_dict(
            torch.load(WEIGHTS_PATH, **torch_load_kwargs)
        )
        loaded_model.eval()
        model = loaded_model
        model_error = None
        return model
    except Exception as exc:
        model_error = f"Unable to load trained model from {WEIGHTS_PATH}: {exc}"
        raise RuntimeError(model_error) from exc


def _sync_device():
    if DEVICE == "cuda":
        torch.cuda.synchronize()


def predict_image_with_timings(image: Image.Image):
    timings = {}

    started_at = time.perf_counter()
    active_model = get_model()
    timings["model_get_ms"] = (time.perf_counter() - started_at) * 1000

    started_at = time.perf_counter()
    image_tensor = transform(image).unsqueeze(0).to(DEVICE)
    timings["preprocess_ms"] = (time.perf_counter() - started_at) * 1000

    _sync_device()
    started_at = time.perf_counter()
    with torch.inference_mode():
        output = active_model(image_tensor)
    _sync_device()
    timings["inference_ms"] = (time.perf_counter() - started_at) * 1000

    started_at = time.perf_counter()
    probs = torch.softmax(output, dim=1)
    confidence, pred = torch.max(probs, 1)
    label = "Fake" if pred.item() == 0 else "Real"
    result = {
        "prediction": label,
        "confidence": round(float(confidence.item()), 6),
        "model_device": DEVICE
    }
    timings["postprocess_ms"] = (time.perf_counter() - started_at) * 1000

    return result, timings


def predict_image(image: Image.Image):
    result, _ = predict_image_with_timings(image)
    return result


def get_model_status():
    return {
        "weights_path": str(WEIGHTS_PATH),
        "weights_present": WEIGHTS_PATH.exists(),
        "loaded": model is not None,
        "device": DEVICE,
        "error": model_error,
    }
