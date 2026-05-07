// Dashboard.jsx — main view with Bible verse, live search, and Pretext note previews
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getNotes, getQuote } from '../api'
import Highlight from '../components/Highlight'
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

    getQuote().then(data => setQuote(data))
  }, [])

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p>Loading notes...</p>

  return (
    <div>
      <div className="dashboard-header">
        <h1>Dashboard</h1>

        {quote && (
          <div className="quote-block">
            <p>"{quote.content}"</p>
            <footer>— {quote.author}</footer>
          </div>
        )}

        <input
          className="search-bar"
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {filteredNotes.length === 0 ? (
        <p className="empty-state">
          {search ? 'No notes match your search.' : 'No notes yet. Create one!'}
        </p>
      ) : (
        <ul className="notes-list">
          {filteredNotes.map(note => (
            <li key={note.id} className="note-card">
              <Link to={`/notes/${note.id}`}>
                <strong>
                  <Highlight text={note.title} query={search} />
                </strong>
                <PretextPreview text={note.content} query={search} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}