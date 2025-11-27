import type { ApiUser, User, UserStatus } from '@/types/user.types'

/**
 * Generates a deterministic status based on user ID
 * This ensures consistent status across renders
 * 
 * @param id - User ID
 * @returns User status (active, inactive, or away)
 */
const getStatusFromId = (id: number): UserStatus => {
  const statuses: UserStatus[] = ['active', 'inactive', 'away']
  return statuses[id % 3]
}

/**
 * Generates avatar URL using DiceBear API
 * Creates consistent avatar based on user's name
 * 
 * @param name - User's full name
 * @returns Avatar URL
 */
const generateAvatarUrl = (name: string): string => {
  // Using DiceBear Avatars API with initials style
  const seed = encodeURIComponent(name)
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seed}&backgroundColor=3b82f6`
}

/**
 * Transforms API user data into application user format
 * Maps external API structure to our internal data model
 * 
 * @param apiUser - Raw user data from API
 * @returns Transformed user object
 */
export const mapApiUserToUser = (apiUser: ApiUser): User => {
  return {
    id: apiUser.id,
    name: apiUser.name,
    role: apiUser.company.name,
    status: getStatusFromId(apiUser.id),
    avatarUrl: generateAvatarUrl(apiUser.name),
    email: apiUser.email,
    phone: apiUser.phone,
    website: apiUser.website,
  }
}

/**
 * Transforms an array of API users into application users
 * 
 * @param apiUsers - Array of raw users from API
 * @returns Array of transformed users
 */
export const mapApiUsersToUsers = (apiUsers: ApiUser[]): User[] => {
  return apiUsers.map(mapApiUserToUser)
}

/**
 * Gets user initials from full name
 * Used for avatar fallbacks
 * 
 * @param name - User's full name
 * @returns Two-letter initials
 * 
 * @example
 * getInitials("John Doe") // "JD"
 * getInitials("Jane") // "JA"
 */
export const getInitials = (name: string): string => {
  const parts = name.trim().split(' ')
  
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase()
  }
  
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}