# Deploy SecureVision Backend on Render

## 1. Push the backend and model to GitHub

Render needs `weights/model_best.pth` to be present in the repo or downloaded during build.
This project is configured to commit only this one model file from `weights/`.

```powershell
git add -A
git commit -m "Prepare backend for Render deployment"
git push origin main
```

## 2. Create a Render Web Service

1. Go to Render Dashboard.
2. Click **New +**.
3. Select **Web Service**.
4. Connect the GitHub repo: `shikha-03/SecureVision`.
5. Use these values:

```text
Runtime: Python
Build Command: pip install --upgrade pip && pip install --index-url https://download.pytorch.org/whl/cpu torch torchvision && pip install -r requirements-render.txt
Start Command: uvicorn main:app --host 0.0.0.0 --port $PORT
```

The included `render.yaml` also lets Render auto-detect these settings.

## 3. Environment variables

Set these in Render if you are not using `render.yaml`:

```text
PYTHON_VERSION=3.11.9
FRONTEND_ORIGINS=https://secure-vision-liard.vercel.app,https://secure-vision-he6vycq0k-shikha-yadavs-projects.vercel.app,https://secure-vision-9uzfg6clb-shikha-yadavs-projects.vercel.app,https://secure-vision-8z1vngad4-shikha-yadavs-projects.vercel.app,http://localhost:5173,http://127.0.0.1:5173
FRONTEND_ORIGIN_REGEX=https://secure-vision(?:-[a-z0-9-]+)?(?:-shikha-yadavs-projects)?\.vercel\.app
SECRET_KEY=<generate a strong random secret>
ENVIRONMENT=production
MODEL_WEIGHTS_PATH=weights/model_best.pth
```

## 4. Update Vercel frontend API URL

After Render deploys, copy your Render backend URL. It will look like:

```text
https://securevision-api.onrender.com
```

In Vercel, set:

```text
VITE_API_BASE_URL=https://securevision-api.onrender.com
```

Then redeploy the frontend.

## Notes

- Render free services sleep after inactivity, so the first request can be slow.
- SQLite database files on Render free instances are not reliable for permanent user data.
- For production auth data, use Render PostgreSQL instead of local SQLite.
