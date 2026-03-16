import cv2
import torch
from deepfake_model import DeepfakeDetector
from face_detector import extract_face
from PIL import Image

device = "cuda" if torch.cuda.is_available() else "cpu"

model = DeepfakeDetector().to(device)
model.eval()

def predict_video(video_path, frame_skip=10):
    cap = cv2.VideoCapture(video_path)
    
    frame_count = 0
    predictions = []

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        if frame_count % frame_skip == 0:
            image = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
            image.save("temp_frame.jpg")
            
            face = extract_face("temp_frame.jpg")
            
            if face is not None:
                face = face.to(device)
                with torch.no_grad():
                    output = model(face)
                    probs = torch.softmax(output, dim=1)
                    predictions.append(probs[:,1].item())  # Probability of Fake

        frame_count += 1

    cap.release()

    if len(predictions) == 0:
        print("No faces detected in video.")
        return

    avg_fake_score = sum(predictions) / len(predictions)

    label = "Fake" if avg_fake_score > 0.5 else "Real"
    print(f"Final Video Prediction: {label} ({avg_fake_score*100:.2f}% Fake Probability)")