const AUTH_KEY = "securevision_user";

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY));
  } catch {
    return null;
  }
}

export function storeUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  localStorage.setItem("username", user.name);
}

export function clearUser() {
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem("username");
}
