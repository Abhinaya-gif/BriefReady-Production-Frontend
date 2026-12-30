
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  return response.json();
}

export async function analyseProjectRequest(description) {
  return apiRequest('/analysis/analyze', {
    method: 'POST',
    body: JSON.stringify({ description }),
  });
}

export async function saveBrief(brief) {
  return apiRequest('/briefs', {
    method: 'POST',
    body: JSON.stringify(brief),
  });
}

export async function getBriefs() {
  return apiRequest('/briefs');
}

export async function getBriefById(id) {
  return apiRequest(`/briefs/${id}`);
}

export { API_BASE_URL };
