// Editor.jsx — form for creating a new note
// Uses uncontrolled inputs (useRef) — values are only read on submit
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { createNote } from '../api'

export default function Editor() {
  const titleRef   = useRef(null)
  const contentRef = useRef(null)
  const navigate   = useNavigate()

  // Read input values and send to backend only when user submits
  async function handleSubmit(e) {
    e.preventDefault()

    const title   = titleRef.current.value.trim()
    const content = contentRef.current.value.trim()

    if (!title) {
      alert('Please enter a title.')
      return
    }

    await createNote(title, content)

    // Redirect back to Dashboard after saving
    navigate('/')
  }

  return (
    <div>
      <h1>New Note</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input
            ref={titleRef}
            type="text"
            placeholder="Note title..."
          />
        </div>
        <div>
          <label>Content</label>
          <textarea
            ref={contentRef}
            placeholder="Write your note..."
            rows={8}
          />
        </div>
        <button type="submit">Save Note</button>
      </form>
    </div>
  )
}