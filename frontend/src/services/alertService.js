import { apiRequest } from "./apiClient";

export function fetchAlerts(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value && String(value).trim()) {
      params.set(key, String(value).trim());
    }
  });
  const query = params.toString();
  return apiRequest(`/alerts${query ? `?${query}` : ""}`);
}

export function fetchAlertById(id) {
  return apiRequest(`/alerts/${id}`);
}

export function createAlert(payload) {
  return apiRequest("/alerts", {
    method: "POST",
    body: payload,
  });
}

export function updateAlert(id, payload) {
  return apiRequest(`/alerts/${id}`, {
    method: "PUT",
    body: payload,
  });
}

export function deleteAlert(id) {
  return apiRequest(`/alerts/${id}`, {
    method: "DELETE",
  });
}
