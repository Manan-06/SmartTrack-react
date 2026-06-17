import { Link } from 'react-router-dom'

function Login() {
  return (
    <section className="login-section">
      <div className="login-card">
        <h1>Log in to SmartTrack</h1>
        <form>
          <label>Email</label>
          <input type="email" placeholder="you@email.com" />
          <label>Password</label>
          <input type="password" placeholder="Enter your password" />
          <button type="submit">Log in</button>
        </form>
        <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
      </div>
    </section>
  )
}

export default Login