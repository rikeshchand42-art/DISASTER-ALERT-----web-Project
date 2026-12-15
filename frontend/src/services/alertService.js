import { apiRequest } from "./apiClient";

export function fetchAlerts(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value && String(value).trim()) {
      params.set(key, String(value).trim());
    }
  });
  const query = params.toString();
  return apiRequest(`/api/alerts${query ? `?${query}` : ""}`);
}

export function fetchAlertById(id) {
  return apiRequest(`/api/alerts/${id}`);
}

export function createAlert(payload) {
  return apiRequest("/api/alerts", {
    method: "POST",
    body: payload,
  });
}

export function updateAlert(id, payload) {
  return apiRequest(`/api/alerts/${id}`, {
    method: "PUT",
    body: payload,
  });
}

export function deleteAlert(id) {
  return apiRequest(`/api/alerts/${id}`, {
    method: "DELETE",
  });
}
