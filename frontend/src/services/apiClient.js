import { API_BASE_URL } from "../config/env";

/**
 * Shared HTTP client wrapper for Sprint 2 backend endpoints.
 * Sends credentials (HTTP-only JWT cookie) and normalizes error payloads.
 */
export async function apiRequest(path, options = {}) {
  const { headers, body, ...rest } = options;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...rest,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data.message || `Request failed with status ${response.status}`
    );
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}
