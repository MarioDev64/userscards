import type { UserStatus } from '@/types/user.types'

/**
 * UserCard layout variants
 * - compact: Minimal layout with essential info (ideal for mobile/lists)
 * - full: Expanded layout with additional details (ideal for desktop/grids)
 */
export type UserCardVariant = 'compact' | 'full'

/**
 * Props for the UserCard component
 */
export interface UserCardProps {
  // Required props
  name: string
  role: string
  status: UserStatus
  avatarUrl: string
  
  // Layout variant
  variant?: UserCardVariant
  
  // Optional data (displayed in full variant)
  email?: string
  phone?: string
  website?: string
  
  // Optional customization
  className?: string
  
  // Optional data-testid for testing
  'data-testid'?: string
}