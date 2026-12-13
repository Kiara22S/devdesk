export const API_URL = "http://localhost:5000/api/issues";

async function request(path = "", options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "The request failed");
  }
  return data;
}

export const issueApi = {
  list: () => request(),
  create: (issue) => request("", {
    method: "POST",
    body: JSON.stringify(issue),
  }),
  update: (id, updates) => request(`/${id}`, {
    method: "PUT",
    body: JSON.stringify(updates),
  }),
  remove: (id) => request(`/${id}`, { method: "DELETE" }),
};
