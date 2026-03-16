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

def predict_video(video_path):
    cap = cv2.VideoCapture(video_path)

    frame_count = 0
    predictions = []

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        # Skip frames (process every 10th frame)
        if frame_count % 10 == 0:
            frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            image = transform(frame_rgb).unsqueeze(0).to(DEVICE)

            with torch.no_grad():
                output = model(image)
                probs = torch.softmax(output, dim=1)
                confidence, pred = torch.max(probs, 1)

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


if __name__ == "__main__":
    result = predict_video("test.mp4")
    print(result)