// App.jsx — top-level layout with navigation, routing, and settings menu
import { Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './views/Dashboard'
import Editor from './views/Editor'
import useTheme from './hooks/useTheme'
import SettingsMenu from './components/SettingsMenu'
import './App.css'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="app">
      <nav className="navbar">
        <span className="nav-brand">📝 Scribe</span>
        <div className="nav-links">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/notes/new">New Note</NavLink>
          <SettingsMenu theme={theme} toggleTheme={toggleTheme} />
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/notes/new" element={<Editor />} />
          <Route path="/notes/:id" element={<Editor />} />
        </Routes>
      </main>
    </div>
  )
}
