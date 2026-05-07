// App.jsx — top-level layout with navigation, routing, and settings menu
import { Routes, Route, NavLink } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import Dashboard from './views/Dashboard'
import Editor from './views/Editor'
import useTheme from './hooks/useTheme'
import SettingsMenu from './components/SettingsMenu'
import './App.css'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [gravityMode, setGravityMode] = useState(false)
  const tapCountRef = useRef(0)
  const tapResetRef = useRef(null)
  const gravityResetRef = useRef(null)

  function triggerGravityMode() {
    setGravityMode(false)
    clearTimeout(gravityResetRef.current)

    requestAnimationFrame(() => {
      setGravityMode(true)
    })

    gravityResetRef.current = setTimeout(() => {
      setGravityMode(false)
    }, 2600)
  }

  function handleBrandClick() {
    tapCountRef.current += 1

    clearTimeout(tapResetRef.current)
    tapResetRef.current = setTimeout(() => {
      tapCountRef.current = 0
    }, 1300)

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0
      triggerGravityMode()
    }
  }

  useEffect(() => {
    return () => {
      clearTimeout(tapResetRef.current)
      clearTimeout(gravityResetRef.current)
    }
  }, [])

  return (
    <div className={`app ${gravityMode ? 'gravity-mode' : ''}`}>
      <nav className="navbar">
        <button
          type="button"
          className="nav-brand"
          onClick={handleBrandClick}
          aria-label="Scribe secret trigger"
        >
          📝 Scribe
        </button>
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
