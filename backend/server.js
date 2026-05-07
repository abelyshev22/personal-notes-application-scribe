// server.js — Express REST API for the Scribe app.
// Handles CRUD for notes and categories, plus a quote proxy endpoint.

require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const db      = require('./db');

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ─── NOTES ────────────────────────────────────────────────────────────────────

// GET /api/notes — return all notes, newest first, joined with category name
app.get('/api/notes', (req, res) => {
  const notes = db.prepare(`
    SELECT n.*, c.name AS category_name, c.color AS category_color
    FROM notes n
    LEFT JOIN categories c ON n.category_id = c.id
    ORDER BY n.updated_at DESC
  `).all();
  res.json(notes);
});

// GET /api/notes/:id — return a single note by id
app.get('/api/notes/:id', (req, res) => {
  const note = db.prepare(`
    SELECT n.*, c.name AS category_name, c.color AS category_color
    FROM notes n
    LEFT JOIN categories c ON n.category_id = c.id
    WHERE n.id = ?
  `).get(req.params.id);

  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

// POST /api/notes — create a new note
app.post('/api/notes', (req, res) => {
  const { title = 'Untitled', content = '', category_id = null } = req.body;

  const result = db.prepare(`
    INSERT INTO notes (title, content, category_id)
    VALUES (?, ?, ?)
  `).run(title, content, category_id);

  // Return the newly created note
  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(note);
});

// PUT /api/notes/:id — update title, content, and/or category
app.put('/api/notes/:id', (req, res) => {
  const { title, content, category_id } = req.body;
  const { id } = req.params;

  const existing = db.prepare('SELECT * FROM notes WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Note not found' });

  db.prepare(`
    UPDATE notes
    SET title       = ?,
        content     = ?,
        category_id = ?,
        updated_at  = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(
    title       ?? existing.title,
    content     ?? existing.content,
    category_id ?? existing.category_id,
    id
  );

  res.json(db.prepare('SELECT * FROM notes WHERE id = ?').get(id));
});

// DELETE /api/notes/:id — delete a note permanently
app.delete('/api/notes/:id', (req, res) => {
  const result = db.prepare('DELETE FROM notes WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Note not found' });
  res.status(204).send();
});

// ─── CATEGORIES ───────────────────────────────────────────────────────────────

// GET /api/categories — list all categories
app.get('/api/categories', (req, res) => {
  const categories = db.prepare('SELECT * FROM categories ORDER BY name').all();
  res.json(categories);
});

// POST /api/categories — create a new category
app.post('/api/categories', (req, res) => {
  const { name, color = '#6366f1' } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });

  const result = db.prepare(
    'INSERT INTO categories (name, color) VALUES (?, ?)'
  ).run(name, color);

  res.status(201).json(db.prepare('SELECT * FROM categories WHERE id = ?').get(result.lastInsertRowid));
});

// ─── QUOTE PROXY ─────────────────────────────────────────────────────────────

// GET /api/quote — fetches a random Bible verse from labs.bible.org
app.get('/api/quote', async (req, res) => {
  try {
    const response = await fetch('https://labs.bible.org/api/?passage=random&type=json')
    const data = await response.json()
    const verse = data[0]
    // Normalize to { content, author } to match what the frontend expects
    res.json({
      content: verse.text,
      author: `${verse.bookname} ${verse.chapter}:${verse.verse}`
    })
  } catch (err) {
    res.status(502).json({ error: 'Could not fetch verse' })
  }
})

// ─── START ────────────────────────────────────────────────────────────────────

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Scribe API running on http://localhost:${PORT}`);
  });
}

module.exports = app;
