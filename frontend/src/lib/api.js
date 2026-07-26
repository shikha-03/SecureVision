const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
const NGROK_SKIP_WARNING_HEADER = { "ngrok-skip-browser-warning": "true" };

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.error) {
    throw new Error(data.detail || data.error || data.message || "Request failed");
  }

  return data;
}

export async function loginUser(credentials) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...NGROK_SKIP_WARNING_HEADER },
    body: JSON.stringify(credentials),
  });

  return parseResponse(response);
}

export async function signupUser(payload) {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...NGROK_SKIP_WARNING_HEADER },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function analyzeMedia(file) {
  const maxImageBytes = 10 * 1024 * 1024;
  const maxVideoBytes = 100 * 1024 * 1024;
  const endpoint = file.type.startsWith("image")
    ? "/predict/image"
    : file.type.startsWith("video")
      ? "/predict/video"
      : null;

  if (!endpoint) {
    throw new Error("Please upload a supported image or video file.");
  }

  const maxBytes = file.type.startsWith("image") ? maxImageBytes : maxVideoBytes;
  if (file.size > maxBytes) {
    throw new Error(`File is too large. Maximum size is ${Math.round(maxBytes / (1024 * 1024))} MB.`);
  }

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: NGROK_SKIP_WARNING_HEADER,
    body: formData,
  });

  return parseResponse(response);
}

export { API_BASE_URL };
