# TrueSight – Deepfake Image & Video Detector

TrueSight is an AI-powered system that detects **deepfake images and videos** using deep learning.
The project combines **computer vision, deep learning, and a modern web interface** to help identify manipulated media.

The system analyzes uploaded images or videos and predicts whether they are **Real or Fake**, along with a confidence score and frame-level analysis.

---

# Features

* Deepfake **image detection**
* Deepfake **video detection**
* **Frame-level analysis** for videos
* **Real vs Fake frame count**
* **Confidence score prediction**
* **Image preview before analysis**
* **Drag & drop upload interface**
* **Fake / Real prediction badge**
* **Confidence progress bar**
* Clean modern UI

---

# System Architecture

User Upload
↓
React Frontend
↓
FastAPI Backend
↓
Deep Learning Model
↓
Prediction Result

The frontend sends uploaded media to the backend API.
The backend processes the media using the trained deep learning model and returns predictions.

---

# Tech Stack

## Frontend

* React
* Vite
* CSS

## Backend

* FastAPI
* Python

## Machine Learning

* PyTorch
* EfficientNet

## Other Libraries

* OpenCV
* Torchvision
* Scikit-learn

---

# Dataset

The model was trained using a **Deepfake Detection Dataset from Kaggle**.

Dataset includes:

* Real images
* Deepfake images
* Frames extracted from manipulated videos

Dataset Source:

Kaggle – Deepfake Detection Dataset

The dataset was preprocessed and reduced for efficient training.

---

# Model Training

The deepfake detection model uses **EfficientNet architecture** for binary classification.

Training configuration:

* Framework: PyTorch
* GPU acceleration enabled
* Optimizer: Adam
* Loss Function: Cross Entropy Loss
* Epochs: 8
* Image size: 224 × 224

The model was trained on a reduced dataset for faster experimentation.

---

# Project Structure

```id="p2tq3x"
DeepGuard
│
├── deepguard-frontend
│   ├── src
│   │   ├── components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── UploadBox.jsx
│   │   │   ├── Examples.jsx
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── UseCases.jsx
│   │   │   ├── FAQ.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   └── App.css
│
├── models
│   └── deepfake_model.py
│
├── services
│   ├── image_service.py
│   └── video_service.py
│
├── weights
│   └── model_best.pth
│
├── main.py
├── train.py
├── test_model.py
├── predict_image.py
├── predict_video.py
└── README.md
```

---

# Installation

## 1 Clone the repository

```id="o8co0d"
git clone https://github.com/yourusername/deepguard-ai.git
cd deepguard-ai
```

---

## 2 Create Python environment

```id="zlsycc"
conda create -n deepguard python=3.10
conda activate deepguard
```

---

## 3 Install backend dependencies

```id="znglf3"
pip install torch torchvision opencv-python fastapi uvicorn scikit-learn
```

---

## 4 Install frontend dependencies

```id="axrljb"
cd deepguard-frontend
npm install
```

---

# Running the Project

## Start Backend

```id="1sbx32"
uvicorn main:app --reload
```

Backend runs on:

```id="7r7ih9"
http://127.0.0.1:8000
```

---

## Start Frontend

```id="il1vxr"
cd deepguard-frontend
npm run dev
```

Frontend runs on:

```id="sr1yb0"
http://localhost:5173
```

---

# Usage

1. Open the frontend in your browser.
2. Upload an image or video.
3. The AI model analyzes the media.
4. The system displays:

* Real or Fake prediction
* Confidence score
* Frame analysis (for videos)

---

# Example Output

Prediction: Fake
Confidence: 92%
Fake Frames: 23
Real Frames: 11

---

# Future Improvements

* Face manipulation heatmap visualization
* Transformer-based deepfake detection
* Real-time video deepfake detection
* Mobile deployment
* Browser-based inference

---

# Applications

* Fake news detection
* Social media verification
* Digital media authentication
* Cybersecurity
* Journalism verification tools

---

# Author

Shikha Yadav

---

# License

This project is intended for **research and educational purposes**.
