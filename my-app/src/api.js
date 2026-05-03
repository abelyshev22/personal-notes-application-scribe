// api.js — helper functions for talking to the NoteKeeper backend API
const BASE_URL = 'http://localhost:3001/api'

// Fetch all notes
export async function getNotes() {
  const res = await fetch(`${BASE_URL}/notes`)
  return res.json()
}