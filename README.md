# SecureVision

SecureVision is an AI-powered deepfake image and video detection system.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, JavaScript
- Backend: FastAPI, Python
- Machine Learning: PyTorch, Torchvision, EfficientNet via `timm`
- Database/Auth: SQLite, SQLAlchemy, passlib, JWT

## Model Weights

The backend expects trained weights at:

```text
weights/model_best.pth
```

If this file is missing or incompatible with the EfficientNet model architecture, prediction endpoints return a clear error message.

## Backend

Install Python dependencies:

```powershell
pip install -r requirements.txt
```

Run the FastAPI backend:

```powershell
uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

## Frontend

Install frontend dependencies:

```powershell
cd frontend
npm install
```

Run the React app:

```powershell
npm run dev
```

Frontend URL:

```text
http://127.0.0.1:5173
```

The frontend reads the backend URL from:

```text
frontend/.env
```

Default value:

```text
VITE_API_BASE_URL=http://127.0.0.1:8000
```

## Main Features

- Image deepfake prediction
- Video deepfake prediction with sampled frame analysis
- Real/Fake prediction badge
- Confidence score and real/fake bars
- Technical report view
- JSON output view
- PDF report download
- Signup, login, profile display, and logout

## API Endpoints

```text
POST /predict/image
POST /predict/video
POST /auth/signup
POST /auth/login
```
