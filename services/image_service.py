from pathlib import Path
import os
import inspect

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


def predict_image(image: Image.Image):
    active_model = get_model()
    image = transform(image).unsqueeze(0).to(DEVICE)

    with torch.no_grad():
        output = active_model(image)
        probs = torch.softmax(output, dim=1)
        confidence, pred = torch.max(probs, 1)

    label = "Fake" if pred.item() == 0 else "Real"

    return {
        "prediction": label,
        "confidence": round(float(confidence.item()), 6),
        "model_device": DEVICE
    }


def get_model_status():
    return {
        "weights_path": str(WEIGHTS_PATH),
        "weights_present": WEIGHTS_PATH.exists(),
        "loaded": model is not None,
        "device": DEVICE,
        "error": model_error,
    }
