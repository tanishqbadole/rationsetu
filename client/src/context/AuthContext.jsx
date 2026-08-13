/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export default AuthContext

function getStoredUser() {
  const storedUser = localStorage.getItem('rationSetu.authUser')
  if (!storedUser) return null

  try {
    const parsed = JSON.parse(storedUser)
    if (parsed && parsed.email) {
      return parsed
    }
    localStorage.removeItem('rationSetu.authUser')
  } catch {
    localStorage.removeItem('rationSetu.authUser')
  }

  return null
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser())
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(getStoredUser()))
  const [loading] = useState(false)

  const login = (userData) => {
    const sanitizedUser = { ...userData, password: undefined }
    localStorage.setItem('rationSetu.authUser', JSON.stringify(sanitizedUser))
    setUser(sanitizedUser)
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem('rationSetu.authUser')
    setUser(null)
    setIsAuthenticated(false)
  }

  const value = useMemo(
    () => ({ user, isAuthenticated, loading, login, logout }),
    [user, isAuthenticated, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export { AuthProvider, useAuth }
