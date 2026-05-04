// App.jsx — top-level layout with navigation and route definitions
import { Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './views/Dashboard'
import Editor from './views/Editor'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <span className="nav-brand">📝 Scribe </span>
        <div className="nav-links">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/notes/new">New Note</NavLink>
          <a href="/about.html">About</a>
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
