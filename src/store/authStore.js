// src/store/authStore.js
import { create } from "zustand";
import api from "../utils/api";

// Auth store handles token, user, login, register, logout
const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: false,

  // Load user from token on page refresh
  loadUser: async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await api.get("/auth/me");
      set({ user: res.data.user, isAuthenticated: true });
    } catch (err) {
      localStorage.removeItem("token");
      set({ user: null, token: null, isAuthenticated: false });
    }
  },

  // Login user (customer or admin)
  login: async (email, password) => {
    try {
      const res = await api.post("/auth/login", { email, password });

      // Save token locally
      localStorage.setItem("token", res.data.token);

      set({
        token: res.data.token,
        user: res.data.user,
        isAuthenticated: true
      });

      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Login failed" };
    }
  },

  // Register customer
  register: async (name, email, phone, password) => {
    try {
      await api.post("/auth/register", { name, email, phone, password });
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Registration failed" };
    }
  },

  // Logout user everywhere
  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: null, isAuthenticated: false });
  }
}));

export default useAuthStore;
