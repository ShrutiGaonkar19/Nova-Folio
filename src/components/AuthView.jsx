import { useState } from 'react'

function AuthView({ onAuthSuccess }) {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (field) => (event) => {
    setFormValues((prev) => ({ ...prev, [field]: event.target.value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const nextErrors = {}

    if (mode === 'register' && !formValues.name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    if (!formValues.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!formValues.password) {
      nextErrors.password = 'Password is required.'
    } else if (formValues.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    if (mode === 'register') {
      if (!formValues.confirmPassword) {
        nextErrors.confirmPassword = 'Please confirm your password.'
      } else if (formValues.confirmPassword !== formValues.password) {
        nextErrors.confirmPassword = "Passwords don't match."
      }
    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    // For now this is a front-end only auth stub.
    if (onAuthSuccess) onAuthSuccess()
  }

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setErrors({})
  }

  const isRegister = mode === 'register'

  return (
    <main className="auth-screen">
      <section className="form-card auth-card">
        <div className="auth-toggle">
          <button
            type="button"
            className={mode === 'login' ? 'auth-toggle-button active' : 'auth-toggle-button'}
            onClick={() => switchMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'auth-toggle-button active' : 'auth-toggle-button'}
            onClick={() => switchMode('register')}
          >
            Register
          </button>
        </div>

        <h1 className="form-title auth-title">
          {isRegister ? 'Create your NovaFolio account' : 'Welcome back to NovaFolio'}
        </h1>
        <p className="hero-subtitle auth-subtitle">
          {isRegister
            ? 'Sign up to start building a beautiful student portfolio in minutes.'
            : 'Log in to continue editing or generating your portfolio.'}
        </p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {isRegister && (
            <div className="input-group full-width">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                value={formValues.name}
                onChange={handleChange('name')}
                placeholder="e.g. Shruti Sharma"
              />
              {errors.name && <p className="input-error">{errors.name}</p>}
            </div>
          )}

          <div className="input-group full-width">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              value={formValues.email}
              onChange={handleChange('email')}
              placeholder="you@example.com"
            />
            {errors.email && <p className="input-error">{errors.email}</p>}
          </div>

          <div className="input-group full-width">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              value={formValues.password}
              onChange={handleChange('password')}
              placeholder="At least 6 characters"
            />
            {errors.password && <p className="input-error">{errors.password}</p>}
          </div>

          {isRegister && (
            <div className="input-group full-width">
              <label htmlFor="auth-confirm-password">Confirm Password</label>
              <input
                id="auth-confirm-password"
                type="password"
                value={formValues.confirmPassword}
                onChange={handleChange('confirmPassword')}
                placeholder="Re-enter your password"
              />
              {errors.confirmPassword && (
                <p className="input-error">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          <div className="form-actions auth-actions">
            <button type="submit" className="primary-button">
              {isRegister ? 'Create account' : 'Login'}
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default AuthView
