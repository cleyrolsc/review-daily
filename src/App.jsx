import { useState } from 'react'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // Frontend only — wire this up to your auth API.
    setSubmitted(true)
  }

  return (
    <div className="page">
      <form className="card" onSubmit={handleSubmit}>
        <div className="brand">
          <span className="logo">🏦</span>
          <h1>SecureBank</h1>
        </div>
        <p className="subtitle">Sign in to your account</p>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Sign in</button>

        <a className="forgot" href="#">Forgot password?</a>

        {submitted && (
          <p className="notice">Signed in as {email} (demo only)</p>
        )}
      </form>
    </div>
  )
}
