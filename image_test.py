import torch
import timm
from torchvision import transforms
from PIL import Image

device = "cuda" if torch.cuda.is_available() else "cpu"
print("Using device:", device)

model = timm.create_model("efficientnet_b0", pretrained=True)
model = model.to(device)
model.eval()

print("Model loaded successfully!")

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])

image = Image.open("test.jpg").convert("RGB")
image = transform(image).unsqueeze(0).to(device)

with torch.no_grad():
    output = model(image)

print("Output shape:", output.shape)
print("Inference successful!")