import axios from 'axios'
import type { ApiUser } from '@/types/user.types'

/**
 * Base URL for JSONPlaceholder API
 */
const BASE_URL = 'https://jsonplaceholder.typicode.com'

/**
 * Axios instance with pre-configured base URL
 * Can be extended with interceptors, headers, etc.
 */
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * API service for user-related operations
 */
export const userApi = {
  /**
   * Fetches all users from the API
   * @returns Promise with array of users from API
   * @throws Error if the request fails
   */
  getUsers: async (): Promise<ApiUser[]> => {
    const response = await apiClient.get<ApiUser[]>('/users')
    return response.data
  },

  /**
   * Fetches a single user by ID
   * @param id - User ID
   * @returns Promise with user data
   * @throws Error if the request fails
   */
  getUserById: async (id: number): Promise<ApiUser> => {
    const response = await apiClient.get<ApiUser>(`/users/${id}`)
    return response.data
  },
}

export default apiClient