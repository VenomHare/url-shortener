"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { authAPI } from "./api-client"

interface User {
  id: string
  email: string
  [key: string]: any
}

interface AuthContextType {
  user: User | null
  loading: boolean
  error: string | null
  signup: (email: string, password: string) => Promise<void>
  signin: (email: string, password: string) => Promise<void>
  logout: () => void
  checkAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const checkAuth = async () => {
    try {
      setLoading(true)
      const response = await authAPI.getMe()
      setUser(response.data.user)
      setError(null)
    } catch (err: any) {
      setUser(null)
      setError(null) // Silent fail for initial check
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkAuth()
  }, [])

  const signup = async (email: string, password: string) => {
    try {
      setLoading(true)
      setError(null)
      const response = await authAPI.signup(email, password)
      // After signup, user should verify email
      setError(null)
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || "Signup failed"
      setError(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const signin = async (email: string, password: string) => {
    try {
      setLoading(true)
      setError(null)
      await authAPI.signin(email, password)
      await checkAuth()
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || "Sign in failed"
      setError(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    authAPI.logout()
    setUser(null)
    setError(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, signup, signin, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
