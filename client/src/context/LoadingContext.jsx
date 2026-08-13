/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react'

const LoadingContext = createContext(null)

export default LoadingContext

function LoadingProvider({ children }) {
  const [loading, setLoading] = useState(false)

  const value = useMemo(() => ({ loading, setLoading }), [loading])

  return <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
}

function useLoading() {
  const context = useContext(LoadingContext)
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider')
  }
  return context
}

export { LoadingProvider, useLoading }
