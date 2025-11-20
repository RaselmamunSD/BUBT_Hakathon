import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import api from '../lib/api'

interface User {
  id: number
  email: string
  full_name: string
  household_size: number
  dietary_preferences: string
  budget_range: number | null
  location: string
  is_staff?: boolean
  profile_picture?: string | null
  profile_picture_url?: string | null
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  loading: boolean
}

interface RegisterData {
  email: string
  password: string
  password2: string
  full_name: string
  household_size: number
  dietary_preferences?: string
  budget_range?: number
  location?: string
  profile_picture?: File | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    const userStr = localStorage.getItem('user')
    if (token && userStr) {
      setUser(JSON.parse(userStr))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    const response = await api.post('/auth/login/', { email, password })
    localStorage.setItem('access_token', response.data.access)
    localStorage.setItem('refresh_token', response.data.refresh)
    localStorage.setItem('user', JSON.stringify(response.data.user))
    setUser(response.data.user)
  }

  const register = async (data: RegisterData) => {
    const formData = new FormData()
    
    // Append required fields
    formData.append('email', data.email)
    formData.append('password', data.password)
    formData.append('password2', data.password2)
    formData.append('full_name', data.full_name)
    formData.append('household_size', data.household_size.toString())
    
    // Append optional fields - always send them, even if empty
    formData.append('dietary_preferences', data.dietary_preferences || '')
    
    if (data.budget_range !== undefined && data.budget_range !== null && data.budget_range !== 0) {
      formData.append('budget_range', data.budget_range.toString())
    }
    
    formData.append('location', data.location || '')
    
    if (data.profile_picture && data.profile_picture instanceof File) {
      formData.append('profile_picture', data.profile_picture)
    }
    
    // Debug: Log what we're sending
    console.log('Sending registration data:', {
      email: data.email,
      full_name: data.full_name,
      household_size: data.household_size,
      has_password: !!data.password,
      has_password2: !!data.password2,
      has_profile_picture: !!(data.profile_picture && data.profile_picture instanceof File),
    })
    
    // Don't set Content-Type header - let the browser set it automatically with boundary
    const response = await api.post('/auth/register/', formData)
    localStorage.setItem('access_token', response.data.access)
    localStorage.setItem('refresh_token', response.data.refresh)
    localStorage.setItem('user', JSON.stringify(response.data.user))
    setUser(response.data.user)
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

