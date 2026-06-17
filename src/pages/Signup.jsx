import { Link } from 'react-router-dom'

function Signup() {
  return (
    <section className="login-section">
      <div className="login-card">
        <h1>Create your account</h1>
        <form>
          <label>Full Name</label>
          <input type="text" placeholder="Your name" />
          <label>Email</label>
          <input type="email" placeholder="you@email.com" />
          <label>Password</label>
          <input type="password" placeholder="Create a password" />
          <button type="submit">Sign up</button>
        </form>
        <p>Already have an account? <Link to="/login">Log in</Link></p>
      </div>
    </section>
  )
}

export default Signup