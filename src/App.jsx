import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      <footer>
        <p>SmartTrack - Academic Credit & Course Planning</p>
      </footer>
    </BrowserRouter>
  )
}

export default App
