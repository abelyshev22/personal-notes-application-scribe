// db.js — sets up the SQLite database and creates tables if they don't exist.
// Uses better-sqlite3 for synchronous, simple DB access.

const Database = require('better-sqlite3');
const path = require('path');

// Allow tests to override DB location (for example ':memory:').
const dbPath = process.env.DB_PATH || path.join(__dirname, 'notes.db');
const db = new Database(dbPath);

// Enable WAL mode for better performance
if (dbPath !== ':memory:') {
  db.pragma('journal_mode = WAL');
}

// Create tables on first run
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id    INTEGER PRIMARY KEY AUTOINCREMENT,
    name  TEXT    NOT NULL UNIQUE,
    color TEXT    NOT NULL DEFAULT '#6366f1'
  );

  CREATE TABLE IF NOT EXISTS notes (
    id          INTEGER  PRIMARY KEY AUTOINCREMENT,
    title       TEXT     NOT NULL DEFAULT 'Untitled',
    content     TEXT     NOT NULL DEFAULT '',
    category_id INTEGER  REFERENCES categories(id) ON DELETE SET NULL,
    created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  -- Seed a default category so the app isn't empty on first run
  INSERT OR IGNORE INTO categories (name, color) VALUES ('General', '#6366f1');
`);

module.exports = db;