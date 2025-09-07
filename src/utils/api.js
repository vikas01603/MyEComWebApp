// frontend/src/utils/api.js
import axios from "axios";

// ✅ Use deployed backend URL (Render backend)
const API = axios.create({
  baseURL: "https://myecomapp.onrender.com",
});

// ✅ Attach JWT if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
