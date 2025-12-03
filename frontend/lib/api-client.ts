import axios from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

// Auth Endpoints
export const authAPI = {
  signup: (email: string, password: string) => apiClient.post("/auth/signup", { email, password }),
  signin: (email: string, password: string) => apiClient.post("/auth/signin", { email, password }),
  getMe: () => apiClient.get("/auth/me"),
  logout: () => {
    // Clear local auth state if needed
    localStorage.removeItem("user")
  },
}

// URL Shortener Endpoints
export const urlAPI = {
  create: (url: string) => apiClient.post("/create", { url }),
  getMyLinks: () => apiClient.get("/mylinks"),
  getShortUrl: (id: string) => apiClient.get(`/${id}`),
}
