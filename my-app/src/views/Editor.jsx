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
  const [note, setNote]                 = useState(null)
  const [loading, setLoading]           = useState(!!id)
  const [activeModal, setActiveModal]   = useState(null)
  const [pendingNote, setPendingNote]   = useState(null)

  const isEditing = !!id

  useEffect(() => {
    if (!isEditing) return
    getNote(id)
      .then(data => setNote(data))
      .finally(() => setLoading(false))
  }, [id])

  async function saveNote(title, content) {
    if (isEditing) {
      await updateNote(id, title, content)
    } else {
      await createNote(title, content)
    }
    navigate('/')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const title   = titleRef.current.value.trim()
    const content = contentRef.current.value.trim()
    if (!title) {
      setActiveModal('missing-title')
      return
    }

    if (!content) {
      setPendingNote({ title, content })
      setActiveModal('empty-content')
      return
    }

    await saveNote(title, content)
  }

  function handleDeleteClick() {
    setActiveModal('delete')
  }

  async function handleConfirmDelete() {
    await deleteNote(id)
    navigate('/')
  }

  async function handleConfirmSaveWithoutContent() {
    if (!pendingNote) return
    await saveNote(pendingNote.title, pendingNote.content)
  }

  if (loading) return <p>Loading note...</p>

  return (
    <div className="editor">
      {activeModal === 'delete' && (
        <ConfirmModal
          message="Are you sure you want to delete this note?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'empty-content' && (
        <ConfirmModal
          message="This note has no content. Save it anyway?"
          confirmLabel="Save Anyway"
          cancelLabel="Go Back"
          confirmClassName="btn-primary"
          onConfirm={handleConfirmSaveWithoutContent}
          onCancel={() => {
            setActiveModal(null)
            setPendingNote(null)
          }}
        />
      )}

      {activeModal === 'missing-title' && (
        <ConfirmModal
          message="Please enter a title before saving."
          confirmLabel="OK"
          confirmClassName="btn-primary"
          showCancel={false}
          onConfirm={() => setActiveModal(null)}
          onCancel={() => setActiveModal(null)}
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