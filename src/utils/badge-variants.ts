import type { UserStatus } from '@/types/user.types'

/**
 * Maps user status to badge variant
 * Ensures type-safe badge styling based on user status
 * 
 * @param status - User status
 * @returns Badge variant string
 */
export const getStatusBadgeVariant = (
  status: UserStatus
): 'success' | 'warning' | 'inactive' => {
  const variantMap: Record<UserStatus, 'success' | 'warning' | 'inactive'> = {
    active: 'success',
    away: 'warning',
    inactive: 'inactive',
  }

  return variantMap[status]
}

/**
 * Maps user status to human-readable label
 * 
 * @param status - User status
 * @returns Capitalized status label
 */
export const getStatusLabel = (status: UserStatus): string => {
  return status.charAt(0).toUpperCase() + status.slice(1)
}