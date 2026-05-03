// Dashboard.jsx — main view that fetches and displays all notes
import { useEffect, useState } from 'react'
import { getNotes } from '../api'

export default function Dashboard() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch]   = useState('')

  // Fetch notes from backend when the component first mounts
  useEffect(() => {
    getNotes()
      .then(data => setNotes(data))
      .finally(() => setLoading(false))
  }, [])

  // Filter notes instantly as the user types — this is the controlled input
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p>Loading notes...</p>

  return (
    <div>
      <h1>Dashboard</h1>
      
      {/* Controlled input — React state updates on every keystroke */}
      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {filteredNotes.length === 0 ? (
        <p>{search ? 'No notes match your search.' : 'No notes yet. Create one!'}</p>
      ) : (
        <ul>
          {filteredNotes.map(note => (
            <li key={note.id}>
              <strong>{note.title}</strong> — {note.updated_at}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}