import { useEffect } from 'react'
import { useUsersStore } from '@/store/useUsersStore'

/**
 * Custom hook that encapsulates user fetching logic
 * Automatically fetches users on mount and provides store state
 * 
 * This is a convenience wrapper around the Zustand store
 * that handles the initial data fetching
 * 
 * @returns Store state and actions
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { users, isLoading, error } = useUsers()
 *   
 *   if (isLoading) return <div>Loading...</div>
 *   if (error) return <div>Error: {error}</div>
 *   
 *   return <div>{users.length} users</div>
 * }
 * ```
 */
export const useUsers = () => {
  const store = useUsersStore()

  useEffect(() => {
    // Fetch users only if not already loaded
    if (store.users.length === 0 && !store.isLoading) {
      store.fetchUsers()
    }
  }, []) // Empty deps - only run on mount

  return store
}