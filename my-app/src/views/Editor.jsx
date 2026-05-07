// Editor.jsx — create or edit a note using uncontrolled inputs
import { useRef, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getNote, createNote, updateNote, deleteNote } from '../api'
import ConfirmModal from '../components/ConfirmModal'

export default function Editor() {
  const { id }       = useParams()
  const navigate     = useNavigate()
  const titleRef     = useRef(null)
  const contentRef   = useRef(null)
  const [note, setNote]               = useState(null)
  const [loading, setLoading]         = useState(!!id)
  const [showConfirm, setShowConfirm] = useState(false)

  const isEditing = !!id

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
    if (!title) { alert('Please enter a title.'); return }

    if (isEditing) {
      await updateNote(id, title, content)
    } else {
      await createNote(title, content)
    }
    navigate('/')
  }

  function handleDeleteClick() {
    setShowConfirm(true)
  }

  async function handleConfirmDelete() {
    await deleteNote(id)
    navigate('/')
  }

  if (loading) return <p>Loading note...</p>

  return (
    <div className="editor">
      {showConfirm && (
        <ConfirmModal
          message="Are you sure you want to delete this note?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      <h1>{isEditing ? 'Edit Note' : 'New Note'}</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            ref={titleRef}
            type="text"
            placeholder="Note title..."
            defaultValue={note?.title ?? ''}
          />
        </div>
        <div className="form-group">
          <label>Content</label>
          <textarea
            ref={contentRef}
            placeholder="Write your note..."
            rows={10}
            defaultValue={note?.content ?? ''}
          />
        </div>
        <div className="editor-actions">
          <button className="btn btn-primary" type="submit">
            {isEditing ? 'Update Note' : 'Save Note'}
          </button>
          {isEditing && (
            <button className="btn btn-danger" type="button" onClick={handleDeleteClick}>
              Delete Note
            </button>
          )}
        </div>
      </form>
    </div>
  )
}