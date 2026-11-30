const request = async (path, options = {}) => {
  const response = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
};
export const getClubs = () => request('/clubs');
export const getEvents = () => request('/events');
export const createEvent = body => request('/events', { method: 'POST', body: JSON.stringify(body) });
export const sendCollaboration = body => request('/collaborations', { method: 'POST', body: JSON.stringify(body) });
