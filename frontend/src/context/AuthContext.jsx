import { createContext, useContext, useEffect, useState } from 'react'

import {
  loginMember,
  logoutMember,
} from '../services/api'


const API_BASE_URL = 'https://gracious-shg-api.vercel.app/api'

const AuthContext = createContext(null)


export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)


  useEffect(() => {
    const loadCurrentUser = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/members/profile/`,
          {
            credentials: 'include',
          }
        )

        if (!response.ok) {
          throw new Error('Not authenticated')
        }

        const data = await response.json()

        setUser(data)

      } catch (error) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadCurrentUser()
  }, [])


  const login = (userData) => {
    setUser(userData)
  }


  const logout = async () => {
    try {
      await logoutMember()
    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      setUser(null)
    }
  }


  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}


export function useAuth() {
  return useContext(AuthContext)
}