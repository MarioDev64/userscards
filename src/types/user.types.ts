/**
 * User status types
 * Represents the current availability status of a user
 */
export type UserStatus = 'active' | 'inactive' | 'away'

/**
 * Raw user data from JSONPlaceholder API
 * This represents the structure we receive from the external API
 */
export interface ApiUser {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
  address: {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: {
      lat: string
      lng: string
    }
  }
  company: {
    name: string
    catchPhrase: string
    bs: string
  }
}

/**
 * Transformed user data for application use
 * This is the clean structure we use throughout the app
 */
export interface User {
  id: number
  name: string
  role: string
  status: UserStatus
  avatarUrl: string
  email: string
  phone: string
  website: string
}