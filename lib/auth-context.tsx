"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type UserRole = "admin" | "medical" | "home-staff" | "family"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  assignedResidentId?: string
}

const mockUsers: Record<string, { password: string; user: User }> = {
  "admin@hogar.com": {
    password: "admin123",
    user: { id: "1", name: "Administrador", email: "admin@hogar.com", role: "admin" },
  },
  "medico@hogar.com": {
    password: "medico123",
    user: { id: "2", name: "Dr. García", email: "medico@hogar.com", role: "medical" },
  },
  "personal@hogar.com": {
    password: "personal123",
    user: { id: "3", name: "María López", email: "personal@hogar.com", role: "home-staff" },
  },
  "familia@hogar.com": {
    password: "familia123",
    user: { id: "4", name: "Juan Pérez", email: "familia@hogar.com", role: "family", assignedResidentId: "1" },
  },
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("hogar-user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const userRecord = mockUsers[email.toLowerCase()]

    if (!userRecord || userRecord.password !== password) {
      throw new Error("Credenciales inválidas")
    }

    setUser(userRecord.user)
    localStorage.setItem("hogar-user", JSON.stringify(userRecord.user))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("hogar-user")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export { mockUsers }
