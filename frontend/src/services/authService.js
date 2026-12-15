import { apiRequest } from "./apiClient";

export function registerUser(payload) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: payload,
  });
}

export function loginUser(payload) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: payload,
  });
}

export function logoutUser() {
  return apiRequest("/auth/logout", {
    method: "POST",
  });
}

export function fetchCurrentUser() {
  return apiRequest("/auth/me");
}

export function fetchTerms() {
  return apiRequest("/terms");
}

export function updateProfile(payload) {
  return apiRequest("/auth/me", {
    method: "PUT",
    body: payload,
  });
}

export function changePassword(payload) {
  return apiRequest("/auth/change-password", {
    method: "PUT",
    body: payload,
  });
}
