import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import { loginUser } from '../services/authService'
import { redirectToDashboard } from '../../../utils/auth'

function LoginPage() {
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (formData) => {
    setLoading(true)
    setMessage('')

    try {
      await new Promise((resolve) => setTimeout(resolve, 800))
      const result = await loginUser(formData)
      if (result.success) {
        setMessage(`Welcome back, ${result.user.name}!`)
        redirectToDashboard(navigate, result.user.role)
      } else {
        setMessage(result.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page">
      <AuthForm
        type="login"
        onSubmit={handleLogin}
        submitLabel="Log In"
        switchLabel="Create an account"
        switchHref="/signup"
        footerText="Demo login uses stored local accounts created during signup."
        footerLink=""
        isLoading={loading}
      />
      {message && <p className="auth-message">{message}</p>}
    </section>
  )
}

export default LoginPage
