const API_BASE_URL = "https://securevision-api.onrender.com";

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
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  return parseResponse(response);
}

export async function signupUser(payload) {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function analyzeMedia(file) {
  const endpoint = file.type.startsWith("image")
    ? "/predict/image"
    : file.type.startsWith("video")
      ? "/predict/video"
      : null;

  if (!endpoint) {
    throw new Error("Please upload a supported image or video file.");
  }

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    body: formData,
  });

  return parseResponse(response);
}

export { API_BASE_URL };
