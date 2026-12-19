const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

async function request(path, { method = "GET", body, token } = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(payload.message || `Request failed (${response.status})`);
  return payload;
}

export const api = {
  login: (body) => request("/auth/login", { method: "POST", body }),
  register: (body) => request("/auth/register", { method: "POST", body }),
  getTasks: (query, token) =>
    request(`/tasks${query ? `?${query}` : ""}`, { token }),
  createTask: (body, token) =>
    request("/tasks", { method: "POST", body, token }),
  updateTask: (id, body, token) =>
    request(`/tasks/${id}`, { method: "PUT", body, token }),
  deleteTask: (id, token) =>
    request(`/tasks/${id}`, { method: "DELETE", token }),
};
