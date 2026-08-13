import { useState } from 'react'
import { requestPasswordReset } from '../services/authService'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')

    setTimeout(() => {
      const result = requestPasswordReset(email)
      setMessage(result.message)
      setLoading(false)
    }, 700)
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-header">
          <p className="auth-kicker">Reset Access</p>
          <h2>Forgot Password</h2>
          <p className="auth-subtitle">Enter your email to receive a reset link.</p>
        </div>

        <label className="auth-field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>

        <div className="auth-footer">
          <a href="/login">Back to login</a>
        </div>
      </form>
      {message && <p className="auth-message">{message}</p>}
    </section>
  )
}

export default ForgotPasswordPage
