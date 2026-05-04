// Dashboard.jsx — displays all notes with live search, Bible verse, and Pretext previews
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getNotes, getQuote } from '../api'
import PretextPreview from '../components/PretextPreview'

export default function Dashboard() {
  const [notes, setNotes]     = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch]   = useState('')
  const [quote, setQuote]     = useState(null)

  useEffect(() => {
    getNotes()
      .then(data => setNotes(data))
      .finally(() => setLoading(false))

    getQuote()
      .then(data => setQuote(data))
  }, [])

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p>Loading notes...</p>

  return (
    <div>
      <h1>Dashboard</h1>

      {quote && (
        <blockquote>
          <p>"{quote.content}"</p>
          <footer>— {quote.author}</footer>
        </blockquote>
      )}

      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredNotes.length === 0 ? (
        <p>{search ? 'No notes match your search.' : 'No notes yet. Create one!'}</p>
      ) : (
        <ul className="notes-list">
          {filteredNotes.map(note => (
            <li key={note.id} className="note-card">
              <Link to={`/notes/${note.id}`}>
                <strong>{note.title}</strong>
                {/* Pretext measures the content and shows a smart preview */}
                <PretextPreview text={note.content} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}