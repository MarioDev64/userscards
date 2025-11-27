import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Users } from './Users'
import { useUsersStore } from '@/store/useUsersStore'

// Mock the API to return simple test data
vi.mock('@/services/api', () => ({
  userApi: {
    getUsers: vi.fn(() => Promise.resolve([
      {
        id: 1,
        name: 'John Doe',
        username: 'johndoe',
        email: 'john@example.com',
        phone: '1234567890',
        website: 'johndoe.com',
        company: { name: 'Software Engineer', catchPhrase: '', bs: '' },
        address: {
          street: '',
          suite: '',
          city: '',
          zipcode: '',
          geo: { lat: '', lng: '' }
        }
      },
      {
        id: 2,
        name: 'Jane Smith',
        username: 'janesmith',
        email: 'jane@example.com',
        phone: '0987654321',
        website: 'janesmith.com',
        company: { name: 'Product Manager', catchPhrase: '', bs: '' },
        address: {
          street: '',
          suite: '',
          city: '',
          zipcode: '',
          geo: { lat: '', lng: '' }
        }
      },
      {
        id: 3,
        name: 'Bob Johnson',
        username: 'bobjohnson',
        email: 'bob@example.com',
        phone: '5555555555',
        website: 'bobjohnson.com',
        company: { name: 'Designer', catchPhrase: '', bs: '' },
        address: {
          street: '',
          suite: '',
          city: '',
          zipcode: '',
          geo: { lat: '', lng: '' }
        }
      },
    ])),
  },
}))

describe('Users Page', () => {
  beforeEach(() => {
    useUsersStore.getState().resetStore()
  })

  it('filters users by name when typing in search input', async () => {
    render(<Users />)

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText('Showing 3 users')).toBeInTheDocument()
    })

    // Type in search
    const searchInput = screen.getByTestId('search-input')
    await userEvent.type(searchInput, 'John')

    // Check filtered results
    await waitFor(() => {
      expect(screen.getByText('Showing 2 users')).toBeInTheDocument()
    })
  })
})