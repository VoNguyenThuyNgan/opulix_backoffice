import axois from "axios";

const api = axois.create({
  // baseURL: "https://opulix-api.onrender.com/api",
  baseURL: "http://localhost:5000/api",
});

//Automatically add token to each request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
