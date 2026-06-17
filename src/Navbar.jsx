import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header>
      <nav>
        <Link to="/" style={{fontWeight: '700', fontSize: '22px', color: '#1D9E75'}}>SmartTrack</Link>
        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Log in</Link>
          <Link to="/signup">Sign up</Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar