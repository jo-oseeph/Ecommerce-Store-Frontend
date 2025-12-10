// src/utils/api.js
import axios from "axios";

// Base Axios instance for clean API calls
const api = axios.create({
  baseURL: "http://localhost:5000/api", // your backend base URL
  withCredentials: false
});

// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
