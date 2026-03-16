import os
import torch
import torch.nn as nn
from torchvision import datasets, transforms
from torch.utils.data import DataLoader
from models.deepfake_model import DeepfakeDetector
from tqdm import tqdm
from sklearn.metrics import classification_report, confusion_matrix

# ======================
# SETTINGS
# ======================
DATA_DIR = "dataset_small"
MODEL_PATH = "weights/model_best.pth"
BATCH_SIZE = 32
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

print("Using device:", DEVICE)

# ======================
# TRANSFORMS
# ======================
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
])

# ======================
# LOAD TEST DATA
# ======================
test_dataset = datasets.ImageFolder(
    os.path.join(DATA_DIR, "Test"),
    transform=transform
)

test_loader = DataLoader(
    test_dataset,
    batch_size=BATCH_SIZE,
    shuffle=False,
    num_workers=0
)

print("Test images:", len(test_dataset))

# ======================
# LOAD MODEL
# ======================
model = DeepfakeDetector().to(DEVICE)
model.load_state_dict(torch.load(MODEL_PATH, map_location=DEVICE))
model.eval()

# ======================
# EVALUATION
# ======================
all_preds = []
all_labels = []

with torch.no_grad():
    for images, labels in tqdm(test_loader):
        images = images.to(DEVICE)
        labels = labels.to(DEVICE)

        outputs = model(images)
        _, preds = torch.max(outputs, 1)

        all_preds.extend(preds.cpu().numpy())
        all_labels.extend(labels.cpu().numpy())

# ======================
# METRICS
# ======================
print("\n📊 Test Results")
print(classification_report(all_labels, all_preds, target_names=test_dataset.classes))

cm = confusion_matrix(all_labels, all_preds)
print("\nConfusion Matrix:")
print(cm)

accuracy = (cm[0][0] + cm[1][1]) / cm.sum() * 100
print(f"\n✅ Test Accuracy: {accuracy:.2f}%")