// SettingsMenu.jsx — a dropdown settings widget in the navbar
// Contains the theme toggle and About page link
import { useState, useEffect, useRef } from 'react'

export default function SettingsMenu({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  // Close the menu if the user clicks outside of it
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="settings-menu" ref={menuRef}>
      {/* Gear icon button */}
      <button
        className="settings-trigger"
        onClick={() => setOpen(o => !o)}
        aria-label="Settings"
      >
        ⚙️
      </button>

      {open && (
        <div className="settings-dropdown">
          <p className="settings-label">Settings</p>

          {/* Theme toggle row */}
          <div className="settings-row">
            <span>{theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}</span>
            <button className="toggle-switch" onClick={toggleTheme}>
              <span className={`toggle-thumb ${theme === 'light' ? 'on' : ''}`} />
            </button>
          </div>

          <div className="settings-divider" />

          {/* About link */}
          <a
            className="settings-link"
            href="/about.html"
            onClick={() => setOpen(false)}
          >
            📄 About
          </a>
        </div>
      )}
    </div>
  )
}
