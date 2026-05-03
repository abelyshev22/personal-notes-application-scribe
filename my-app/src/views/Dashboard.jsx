// Dashboard.jsx — main view that fetches and displays all notes
import { useEffect, useState } from 'react'
import { getNotes } from '../api'

export default function Dashboard() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch notes from backend when the component first mounts
  useEffect(() => {
    getNotes()
      .then(data => setNotes(data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading notes...</p>

  return (
    <div>
      <h1>Dashboard</h1>
      {notes.length === 0 ? (
        <p>No notes yet. Create one!</p>
      ) : (
        <ul>
          {notes.map(note => (
            <li key={note.id}>
              <strong>{note.title}</strong> — {note.updated_at}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}