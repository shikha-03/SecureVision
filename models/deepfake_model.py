import torch
import timm
import torch.nn as nn

class DeepfakeDetector(nn.Module):
    def __init__(self, pretrained=True):
        super().__init__()
        
        # Load EfficientNet with ImageNet pretrained weights
        self.model = timm.create_model(
            "efficientnet_b0",
            pretrained=pretrained,
            num_classes=2
        )

    def forward(self, x):
        return self.model(x)


if __name__ == "__main__":
    device = "cuda" if torch.cuda.is_available() else "cpu"
    model = DeepfakeDetector().to(device)
    print("EfficientNet-B0 ready for fine-tuning on:", device)
