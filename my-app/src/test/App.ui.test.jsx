import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import * as api from '../api'

vi.mock('../api', async () => {
  const actual = await vi.importActual('../api')
  return {
    ...actual,
    getNotes: vi.fn(),
    getQuote: vi.fn(),
    getNote: vi.fn(),
    createNote: vi.fn(),
    updateNote: vi.fn(),
    deleteNote: vi.fn(),
  }
})

vi.mock('../components/PretextPreview', () => ({
  default: ({ text }) => <p>{text}</p>,
}))

describe('Scribe UI workflows', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    localStorage.clear()
    document.documentElement.setAttribute('data-theme', 'light')

    api.getNotes.mockResolvedValue([
      { id: 1, title: 'Blue Note', content: 'Contains highlight text' },
    ])
    api.getQuote.mockResolvedValue({ content: 'Test quote', author: 'Author' })
    api.getNote.mockResolvedValue({ id: 1, title: 'Existing Note', content: 'Editable content' })
    api.createNote.mockResolvedValue({ id: 2, title: 'New one', content: 'Body' })
    api.updateNote.mockResolvedValue({ id: 1, title: 'Updated', content: 'Updated content' })
    api.deleteNote.mockResolvedValue({})
  })

  function renderApp(initialPath = '/') {
    return render(
      <MemoryRouter initialEntries={[initialPath]}>
        <App />
      </MemoryRouter>
    )
  }

  test('renders dashboard route and note list', async () => {
    renderApp('/')

    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
    expect(await screen.findByText('Blue Note')).toBeInTheDocument()
    expect(screen.getByText(/Test quote/i)).toBeInTheDocument()
  })

  test('highlights matching search text in note title', async () => {
    const { container } = renderApp('/')

    const searchInput = await screen.findByPlaceholderText('Search notes...')
    await userEvent.type(searchInput, 'Blue')

    const mark = container.querySelector('mark.search-highlight')
    expect(mark).toBeInTheDocument()
    expect(mark).toHaveTextContent('Blue')
  })

  test('creates a new note from the editor flow', async () => {
    renderApp('/notes/new')

    await userEvent.type(screen.getByPlaceholderText('Note title...'), '  My UI Note  ')
    await userEvent.type(screen.getByPlaceholderText('Write your note...'), '  Some content  ')
    await userEvent.click(screen.getByRole('button', { name: 'Save Note' }))

    await waitFor(() => {
      expect(api.createNote).toHaveBeenCalledWith('My UI Note', 'Some content')
    })
  })

  test('shows confirm modal and deletes note from edit flow', async () => {
    renderApp('/notes/1')

    expect(await screen.findByRole('button', { name: 'Delete Note' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Delete Note' }))

    expect(screen.getByText('Are you sure you want to delete this note?')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }))

    await waitFor(() => {
      expect(api.deleteNote).toHaveBeenCalledWith('1')
    })
  })

  test('toggles theme via settings menu', async () => {
    const { container } = renderApp('/')

    expect(document.documentElement.getAttribute('data-theme')).toBe('light')

    await userEvent.click(await screen.findByLabelText('Settings'))
    const toggleButton = container.querySelector('.toggle-switch')
    await userEvent.click(toggleButton)

    await waitFor(() => {
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    })
  })
})
