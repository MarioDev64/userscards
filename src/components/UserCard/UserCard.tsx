import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Mail, Phone, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getStatusBadgeVariant, getStatusLabel } from '@/utils/badge-variants'
import { getInitials } from '@/utils/mappers'
import type { UserCardProps } from './UserCard.types'

/**
 * UserCard Component
 * 
 * A reusable card component for displaying user information with two layout variants:
 * - **compact**: Minimal horizontal layout with avatar, name, role, and status
 * - **full**: Expanded vertical layout with additional contact information
 * 
 * @component
 * @example
 * // Compact variant (mobile-friendly)
 * <UserCard
 *   name="John Doe"
 *   role="Software Engineer"
 *   status="active"
 *   avatarUrl="https://..."
 *   variant="compact"
 * />
 * 
 * @example
 * // Full variant (desktop-optimized)
 * <UserCard
 *   name="Jane Smith"
 *   role="Product Manager"
 *   status="away"
 *   avatarUrl="https://..."
 *   variant="full"
 *   email="jane@example.com"
 *   phone="+1234567890"
 *   website="example.com"
 * />
 */
export function UserCard({
  name,
  role,
  status,
  avatarUrl,
  variant = 'full',
  email,
  phone,
  website,
  className,
  'data-testid': dataTestId = 'user-card',
}: UserCardProps) {
  // Compact variant: Horizontal layout
  if (variant === 'compact') {
    return (
      <Card 
        className={cn('hover:shadow-md transition-shadow', className)}
        data-testid={dataTestId}
      >
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            {/* Avatar - Small */}
            <Avatar className="size-10 shrink-0">
              <AvatarImage src={avatarUrl} alt={name} />
              <AvatarFallback>{getInitials(name)}</AvatarFallback>
            </Avatar>
            
            {/* User Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">
                {name}
              </h3>
              <p className="text-xs text-muted-foreground truncate">
                {role}
              </p>
            </div>
            
            {/* Status Badge */}
            <Badge 
              variant={getStatusBadgeVariant(status)}
              className="shrink-0"
            >
              {getStatusLabel(status)}
            </Badge>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Full variant: Vertical layout with detailed info
  return (
    <Card 
      className={cn('hover:shadow-md transition-shadow', className)}
      data-testid={dataTestId}
    >
      <CardHeader className="text-center pb-4">
        {/* Avatar - Large */}
        <div className="flex justify-center mb-3">
          <Avatar className="size-20">
            <AvatarImage src={avatarUrl} alt={name} />
            <AvatarFallback className="text-lg">
              {getInitials(name)}
            </AvatarFallback>
          </Avatar>
        </div>
        
        {/* Name and Role */}
        <CardTitle className="text-xl">
          {name}
        </CardTitle>
        <CardDescription className="text-sm">
          {role}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Status Badge */}
        <div className="flex justify-center">
          <Badge variant={getStatusBadgeVariant(status)}>
            {getStatusLabel(status)}
          </Badge>
        </div>

        {/* Contact Information (if provided) */}
        {(email || phone || website) && (
          <div className="space-y-2 pt-2 border-t">
            {email && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="size-4 shrink-0" />
                <span className="truncate">{email}</span>
              </div>
            )}
            
            {phone && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="size-4 shrink-0" />
                <span className="truncate">{phone}</span>
              </div>
            )}
            
            {website && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe className="size-4 shrink-0" />
                <span className="truncate">{website}</span>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}