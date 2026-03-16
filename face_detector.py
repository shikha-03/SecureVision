from facenet_pytorch import MTCNN
from PIL import Image
import torch

device = "cuda" if torch.cuda.is_available() else "cpu"

mtcnn = MTCNN(
    image_size=224,
    margin=20,
    device=device
)

def extract_face(image_path):
    image = Image.open(image_path).convert("RGB")
    face = mtcnn(image)
    
    if face is None:
        return None
    
    return face.unsqueeze(0)  # Add batch dimension