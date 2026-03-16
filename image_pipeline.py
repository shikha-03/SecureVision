import torch
from models.deepfake_model import DeepfakeDetector
from face_detector import extract_face

device = "cuda" if torch.cuda.is_available() else "cpu"

model = DeepfakeDetector().to(device)
model.eval()

def predict_image(image_path):
    face = extract_face(image_path)
    
    if face is None:
        print("No face detected.")
        return
    
    face = face.to(device)

    with torch.no_grad():
        output = model(face)
        probs = torch.softmax(output, dim=1)
        confidence, prediction = torch.max(probs, dim=1)

    label = "Fake" if prediction.item() == 1 else "Real"
    print(f"Prediction: {label} ({confidence.item()*100:.2f}%)")

if __name__ == "__main__":
    predict_image("test.jpg")