import { useState } from 'react'
import { Link } from 'react-router-dom'

function AuthForm({
  type,
  onSubmit,
  submitLabel,
  switchLabel,
  switchHref,
  footerText,
  footerLink,
  isLoading,
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'citizen',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    if (type === 'signup' && !formData.name.trim()) {
      nextErrors.name = 'Name is required.'
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid email.'
    }
    if (!formData.password) {
      nextErrors.password = 'Password is required.'
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    onSubmit(formData)
  }

  return (
    <form className="auth-card" onSubmit={handleSubmit} noValidate>
      <div className="auth-header">
        <p className="auth-kicker">Secure Access</p>
        <h2>{type === 'signup' ? 'Create your account' : 'Welcome back'}</h2>
        <p className="auth-subtitle">
          {type === 'signup'
            ? 'Join RationSetu as a citizen, shopkeeper, or admin.'
            : 'Sign in to manage your ration services.'}
        </p>
      </div>

      <label className="auth-field">
        <span>Role</span>
        <select name="role" value={formData.role} onChange={handleChange} aria-label="Select your role">
          <option value="citizen">Citizen</option>
          <option value="shopkeeper">Shopkeeper</option>
          <option value="admin">Admin</option>
        </select>
      </label>

      {type === 'signup' && (
        <label className="auth-field">
          <span>Full Name</span>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            autoComplete="name"
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <small className="auth-error" id="name-error">{errors.name}</small>}
        </label>
      )}

      <label className="auth-field">
        <span>Email</span>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          autoComplete="email"
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && <small className="auth-error" id="email-error">{errors.email}</small>}
      </label>

      <label className="auth-field">
        <span>Password</span>
        <div className="password-wrap">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            autoComplete={type === 'signup' ? 'new-password' : 'current-password'}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        {errors.password && <small className="auth-error" id="password-error">{errors.password}</small>}
      </label>

      <button type="submit" className="auth-submit" disabled={isLoading}>
        {isLoading ? 'Please wait...' : submitLabel}
      </button>

      <div className="auth-footer">
        <Link to={switchHref}>{switchLabel}</Link>
        {type === 'login' && (
          <Link to="/forgot-password" className="secondary-link">
            Forgot Password?
          </Link>
        )}
      </div>

      <p className="auth-footnote">{footerText}</p>
      {footerLink && <Link to={footerLink}>{footerLink.replace('/', '')}</Link>}
    </form>
  )
}

export default AuthForm
