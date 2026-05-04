// api.js — helper functions for talking to the NoteKeeper backend API
const BASE_URL = 'http://localhost:3001/api'

// Fetch all notes
export async function getNotes() {
  const res = await fetch(`${BASE_URL}/notes`)
  return res.json()
}

// Create a new note, returns the saved note from the server
export async function createNote(title, content) {
  const res = await fetch(`${BASE_URL}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  })
  return res.json()
}

// Fetch a random Bible verse
export async function getQuote() {
  const res = await fetch(`${BASE_URL}/quote`)
  return res.json()
}

// Fetch a single note by id
export async function getNote(id) {
  const res = await fetch(`${BASE_URL}/notes/${id}`)
  return res.json()
}

// Update an existing note by id
export async function updateNote(id, title, content) {
  const res = await fetch(`${BASE_URL}/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  })
  return res.json()
}

// Delete a note by id
export async function deleteNote(id) {
  await fetch(`${BASE_URL}/notes/${id}`, { method: 'DELETE' })
}