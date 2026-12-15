import { apiRequest } from "./apiClient";

export function fetchUsers() {
  return apiRequest("/users");
}

export function updateUserRole(id, role) {
  return apiRequest(`/users/${id}/role`, {
    method: "PATCH",
    body: { role },
  });
}

export function updateUserStatus(id, status) {
  return apiRequest(`/users/${id}/status`, {
    method: "PATCH",
    body: { status },
  });
}
