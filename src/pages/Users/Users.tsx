import { useUsers } from '@/hooks/useUsers'
import { UserCard } from '@/components/UserCard'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'

/**
 * Users Page Component
 * 
 * Main page that displays a searchable directory of users
 * Features:
 * - Fetches users from API on mount
 * - Client-side filtering by name
 * - Responsive layout with different card variants
 * - Loading and error states
 */
export function Users() {
  const { filteredUsers, isLoading, error, searchQuery, setSearchQuery } = useUsers()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold mb-2">Users Directory</h1>
          <p className="text-muted-foreground">
            Manage and search through user profiles
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Search Input */}
          <div className="max-w-md">
            <Input
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
              aria-label="Search users by name"
              data-testid="search-input"
            />
          </div>

          {/* Results Count */}
          {!isLoading && !error && (
            <p className="text-sm text-muted-foreground" data-testid="results-count">
              Showing {filteredUsers.length} {filteredUsers.length === 1 ? 'user' : 'users'}
            </p>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-3 rounded-lg border p-6">
                  <div className="flex justify-center">
                    <Skeleton className="size-20 rounded-full" />
                  </div>
                  <Skeleton className="h-4 w-3/4 mx-auto" />
                  <Skeleton className="h-3 w-1/2 mx-auto" />
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="rounded-lg border border-destructive bg-destructive/10 p-4">
              <p className="text-sm text-destructive">
                <strong>Error:</strong> {error}
              </p>
            </div>
          )}

          {/* User Grid - Responsive layout */}
          {!isLoading && !error && (
            <>
              {/* Mobile: Compact variant, single column */}
              <div className="grid grid-cols-1 gap-3 sm:hidden" data-testid="user-list">
                {filteredUsers.map((user) => (
                  <UserCard
                    key={user.id}
                    name={user.name}
                    role={user.role}
                    status={user.status}
                    avatarUrl={user.avatarUrl}
                    variant="compact"
                    data-testid="user-card"
                  />
                ))}
              </div>

              {/* Tablet & Desktop: Full variant, multi-column grid */}
              <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="user-list">
                {filteredUsers.map((user) => (
                  <UserCard
                    key={user.id}
                    name={user.name}
                    role={user.role}
                    status={user.status}
                    avatarUrl={user.avatarUrl}
                    email={user.email}
                    phone={user.phone}
                    website={user.website}
                    variant="full"
                    data-testid="user-card"
                  />
                ))}
              </div>
            </>
          )}

          {/* Empty State */}
          {!isLoading && !error && filteredUsers.length === 0 && searchQuery && (
            <div className="text-center py-12" data-testid="empty-state">
              <p className="text-muted-foreground text-lg">
                No users found matching <strong>"{searchQuery}"</strong>
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Try adjusting your search terms
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}