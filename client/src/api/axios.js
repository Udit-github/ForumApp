import axios from 'axios';

// Single axios instance for the whole app.
// withCredentials lets the browser send/receive the httpOnly auth cookie.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
});

export default api;
