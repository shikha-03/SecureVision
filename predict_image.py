import torch
import cv2
import numpy as np
from torchvision import transforms
from models.deepfake_model import DeepfakeDetector

DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

model = DeepfakeDetector().to(DEVICE)
model.load_state_dict(torch.load("weights/model_best.pth", map_location=DEVICE))
model.eval()

transform = transforms.Compose([
    transforms.ToPILImage(),
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])

def predict_image(image_path):
    image = cv2.imread(image_path)
    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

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

if __name__ == "__main__":
    result = predict_image("test.jpg")
    print(result)