// Editor.jsx — handles both creating a new note and editing an existing one.
import { useRef, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getNote, createNote, updateNote, deleteNote } from '../api'

export default function Editor() {
  const { id }       = useParams()
  const navigate     = useNavigate()
  const titleRef     = useRef(null)
  const contentRef   = useRef(null)
  const [note, setNote]       = useState(null)   // holds existing note data
  const [loading, setLoading] = useState(!!id)

  const isEditing = !!id

  // Fetch the note data into state — form renders after this resolves
  useEffect(() => {
    if (!isEditing) return
    getNote(id)
      .then(data => setNote(data))
      .finally(() => setLoading(false))
  }, [id])

  async function handleSubmit(e) {
    e.preventDefault()
    const title   = titleRef.current.value.trim()
    const content = contentRef.current.value.trim()

    if (!title) {
      alert('Please enter a title.')
      return
    }

    if (isEditing) {
      await updateNote(id, title, content)
    } else {
      await createNote(title, content)
    }
    navigate('/')
  }

  async function handleDelete() {
    if (!window.confirm('Delete this note?')) return
    await deleteNote(id)
    navigate('/')
  }

  if (loading) return <p>Loading note...</p>

  return (
    <div>
      <h1>{isEditing ? 'Edit Note' : 'New Note'}</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          {/* defaultValue pre-fills the uncontrolled input with existing note data */}
          <input
            ref={titleRef}
            type="text"
            placeholder="Note title..."
            defaultValue={note?.title ?? ''}
          />
        </div>
        <div>
          <label>Content</label>
          <textarea
            ref={contentRef}
            placeholder="Write your note..."
            rows={8}
            defaultValue={note?.content ?? ''}
          />
        </div>
        <button type="submit">{isEditing ? 'Update Note' : 'Save Note'}</button>
        {isEditing && (
          <button type="button" onClick={handleDelete}>Delete Note</button>
        )}
      </form>
    </div>
  )
}