"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { type Customer, db } from "@/lib/database"

interface AuthContextType {
  customer: Customer | null
  login: (email: string) => Promise<Customer | null>
  register: (customerData: Omit<Customer, "id" | "createdAt">) => Promise<Customer>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const savedCustomerId = localStorage.getItem("current_customer_id")
    if (savedCustomerId) {
      const customers = JSON.parse(localStorage.getItem("cake_customers") || "[]")
      const foundCustomer = customers.find((c: Customer) => c.id === savedCustomerId)
      if (foundCustomer) {
        setCustomer(foundCustomer)
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string): Promise<Customer | null> => {
    const foundCustomer = db.getCustomerByEmail(email)
    if (foundCustomer) {
      setCustomer(foundCustomer)
      localStorage.setItem("current_customer_id", foundCustomer.id)
      return foundCustomer
    }
    return null
  }

  const register = async (customerData: Omit<Customer, "id" | "createdAt">): Promise<Customer> => {
    const newCustomer = db.createCustomer(customerData)
    setCustomer(newCustomer)
    localStorage.setItem("current_customer_id", newCustomer.id)
    return newCustomer
  }

  const logout = () => {
    setCustomer(null)
    localStorage.removeItem("current_customer_id")
  }

  return (
    <AuthContext.Provider value={{ customer, login, register, logout, isLoading }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
