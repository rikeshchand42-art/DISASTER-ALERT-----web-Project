import { apiRequest } from "./apiClient";

export function fetchUsers() {
  return apiRequest("/api/users");
}

export function updateUserRole(id, role) {
  return apiRequest(`/api/users/${id}/role`, {
    method: "PATCH",
    body: { role },
  });
}

export function updateUserStatus(id, status) {
  return apiRequest(`/api/users/${id}/status`, {
    method: "PATCH",
    body: { status },
  });
}
