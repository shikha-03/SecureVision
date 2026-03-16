import torch
from torchvision import transforms
from PIL import Image
from models.deepfake_model import DeepfakeDetector

DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

model = DeepfakeDetector().to(DEVICE)
model.load_state_dict(torch.load("weights/model_best.pth", map_location=DEVICE, weights_only=True))
model.eval()

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])

def predict_image(image: Image.Image):
    image = transform(image).unsqueeze(0).to(DEVICE)

    with torch.no_grad():
        output = model(image)
        probs = torch.softmax(output, dim=1)
        confidence, pred = torch.max(probs, 1)

    label = "Fake" if pred.item() == 0 else "Real"

    return {
        "prediction": label,
        "confidence": float(confidence.item())
    }