import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import { signupUser, loginUser } from '../services/authService'
import { redirectToDashboard } from '../../../utils/auth'

function SignupPage() {
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (formData) => {
    setLoading(true)
    setMessage('')

    try {
      await new Promise((resolve) => setTimeout(resolve, 900))
      const result = await signupUser(formData)
      if (!result.success) {
        setMessage(result.message)
        return
      }

      const loginResult = await loginUser(formData)
      if (loginResult.success) {
        setMessage(`Account created successfully for ${loginResult.user.role}.`)
        redirectToDashboard(navigate, loginResult.user.role)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-page">
      <AuthForm
        type="signup"
        onSubmit={handleSignup}
        submitLabel="Create Account"
        switchLabel="Already have an account?"
        switchHref="/login"
        footerText="Your information is stored locally in this browser for demo purposes."
        footerLink=""
        isLoading={loading}
      />
      {message && <p className="auth-message">{message}</p>}
    </section>
  )
}

export default SignupPage
