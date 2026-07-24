const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function handle(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data;
}

export const api = {
  getProjects: () => fetch(`${API_URL}/projects`).then(handle),
  createProject: (project) =>
    fetch(`${API_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project),
    }).then(handle),
  updateProject: (id, project) =>
    fetch(`${API_URL}/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project),
    }).then(handle),
  deleteProject: (id) =>
    fetch(`${API_URL}/projects/${id}`, { method: 'DELETE' }).then(handle),
  checkAdminPassword: (password) =>
    fetch(`${API_URL}/admin/check?password=${encodeURIComponent(password)}`).then(handle),
};
