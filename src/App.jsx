
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Applications from './pages/Applications'
import Dashboard from './pages/Dashboard'
import Opportunities from './pages/Opportunities'
import Preparations from './pages/Preparations'
import Skills from './pages/Skills'
import Profile from './pages/Profile'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/preparations" element={<Preparations />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
