import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { userApi } from '@/services/api'
import { mapApiUsersToUsers } from '@/utils/mappers'
import type { User } from '@/types/user.types'

/**
 * Users Store State Interface
 * Defines the shape of the store state and actions
 */
interface UsersState {
  // Data state
  users: User[]
  
  // UI state
  isLoading: boolean
  error: string | null
  searchQuery: string
  
  // Computed state
  filteredUsers: User[]
  
  // Actions
  fetchUsers: () => Promise<void>
  setSearchQuery: (query: string) => void
  resetStore: () => void
}

/**
 * Initial state for the store
 */
const initialState = {
  users: [],
  isLoading: false,
  error: null,
  searchQuery: '',
  filteredUsers: [],
}

/**
 * Users Store
 * Manages global state for user data, filtering, and loading states
 * 
 * Features:
 * - Fetches users from API
 * - Client-side filtering by name
 * - Loading and error states
 * - DevTools integration for debugging
 */
export const useUsersStore = create<UsersState>()(
  devtools(
    (set, get) => ({
      ...initialState,

      /**
       * Fetches users from the API and updates the store
       * Automatically applies current search filter after fetching
       */
      fetchUsers: async () => {
        set({ isLoading: true, error: null })
        
        try {
          const apiUsers = await userApi.getUsers()
          const transformedUsers = mapApiUsersToUsers(apiUsers)
          
          set({ 
            users: transformedUsers, 
            isLoading: false 
          })
          
          // Apply current search filter after fetching
          get().setSearchQuery(get().searchQuery)
          
        } catch (error) {
          const errorMessage = error instanceof Error 
            ? error.message 
            : 'Failed to fetch users'
          
          set({ 
            error: errorMessage, 
            isLoading: false,
            users: [],
            filteredUsers: []
          })
        }
      },

      /**
       * Updates the search query and filters users
       * Filters by user name (case-insensitive)
       * 
       * @param query - Search string to filter by
       */
      setSearchQuery: (query: string) => {
        const { users } = get()
        
        const filtered = query.trim() === ''
          ? users
          : users.filter(user =>
              user.name.toLowerCase().includes(query.toLowerCase())
            )
        
        set({ 
          searchQuery: query, 
          filteredUsers: filtered 
        })
      },

      /**
       * Resets the store to initial state
       * Useful for cleanup or testing
       */
      resetStore: () => {
        set(initialState)
      },
    }),
    {
      name: 'users-store', // Name for DevTools
    }
  )
)

/**
 * Selector hooks for specific parts of state
 * These can be used to optimize re-renders by subscribing to specific slices
 */

// Hook to get only filtered users
export const useFilteredUsers = () => 
  useUsersStore((state) => state.filteredUsers)

// Hook to get only loading state
export const useUsersLoading = () => 
  useUsersStore((state) => state.isLoading)

// Hook to get only error state
export const useUsersError = () => 
  useUsersStore((state) => state.error)

// Hook to get only search query
export const useSearchQuery = () => 
  useUsersStore((state) => state.searchQuery)