process.env.DB_PATH = ':memory:'

const request = require('supertest')
const app = require('../server')
const db = require('../db')

describe('Scribe API', () => {
  beforeEach(() => {
    db.prepare('DELETE FROM notes').run()
  })

  afterAll(() => {
    db.close()
  })

  test('GET /api/notes returns 200 and array', async () => {
    const res = await request(app).get('/api/notes')

    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
  })

  test('POST /api/notes creates a note', async () => {
    const payload = { title: 'Test title', content: 'Test content' }

    const res = await request(app)
      .post('/api/notes')
      .send(payload)

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject(payload)
    expect(res.body.id).toEqual(expect.any(Number))
  })

  test('GET /api/notes/:id returns the created note', async () => {
    const created = await request(app)
      .post('/api/notes')
      .send({ title: 'Find me', content: 'By id' })

    const res = await request(app).get(`/api/notes/${created.body.id}`)

    expect(res.status).toBe(200)
    expect(res.body.id).toBe(created.body.id)
    expect(res.body.title).toBe('Find me')
    expect(res.body.content).toBe('By id')
  })

  test('PUT /api/notes/:id updates a note', async () => {
    const created = await request(app)
      .post('/api/notes')
      .send({ title: 'Old title', content: 'Old content' })

    const res = await request(app)
      .put(`/api/notes/${created.body.id}`)
      .send({ title: 'New title', content: 'New content' })

    expect(res.status).toBe(200)
    expect(res.body.title).toBe('New title')
    expect(res.body.content).toBe('New content')
  })

  test('DELETE /api/notes/:id removes a note', async () => {
    const created = await request(app)
      .post('/api/notes')
      .send({ title: 'Delete me', content: 'Soon gone' })

    const deleted = await request(app).delete(`/api/notes/${created.body.id}`)
    const afterDelete = await request(app).get(`/api/notes/${created.body.id}`)

    expect(deleted.status).toBe(204)
    expect(afterDelete.status).toBe(404)
    expect(afterDelete.body).toEqual({ error: 'Note not found' })
  })

  test('GET /api/notes/:id returns 404 for a missing note', async () => {
    const res = await request(app).get('/api/notes/999999')

    expect(res.status).toBe(404)
    expect(res.body).toEqual({ error: 'Note not found' })
  })

  test('DELETE /api/notes/:id returns 404 for a missing note', async () => {
    const res = await request(app).delete('/api/notes/999999')

    expect(res.status).toBe(404)
    expect(res.body).toEqual({ error: 'Note not found' })
  })

  test('POST /api/categories returns 400 when name is missing', async () => {
    const res = await request(app)
      .post('/api/categories')
      .send({ color: '#ffffff' })

    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: 'name is required' })
  })

  test('GET /api/quote returns normalized { content, author } shape', async () => {
    const originalFetch = global.fetch
    global.fetch = jest.fn().mockResolvedValue({
      json: async () => ([{
        text: 'A test verse',
        bookname: 'John',
        chapter: 3,
        verse: 16
      }])
    })

    const res = await request(app).get('/api/quote')

    expect(res.status).toBe(200)
    expect(res.body).toEqual({ content: 'A test verse', author: 'John 3:16' })
    expect(global.fetch).toHaveBeenCalled()

    global.fetch = originalFetch
  })
})