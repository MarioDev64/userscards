# Users Directory - React + TypeScript

A modern, responsive user directory application built with React, TypeScript, and Vite. This project demonstrates clean component design, reusability, and proper state management.

## 🚀 Features

- **Reusable UserCard Component** with two layout variants (compact & full)
- **Responsive Design** that adapts from mobile to desktop
- **Client-side Filtering** by user name
- **Real API Integration** with JSONPlaceholder
- **Type-safe** with TypeScript
- **State Management** with Zustand
- **Comprehensive Testing** with Vitest and React Testing Library
- **Modern UI** with shadcn/ui and Tailwind CSS

## 📋 Requirements Met

✅ Reusable `<UserCard />` component with props: name, role, status, avatarUrl  
✅ Two layout variants: **compact** (mobile) and **full** (desktop)  
✅ Fully responsive design (mobile → tablet → desktop)  
✅ Users page that fetches data from `https://jsonplaceholder.typicode.com/users`  
✅ Client-side filter by name  
✅ Unit tests with React Testing Library  
✅ Clean file structure and readable code  

## 🎨 Bonus Features Implemented

✅ Component documentation with JSDoc comments  
✅ Design system with shadcn/ui components  
✅ Custom hook `useUsers()` for data fetching  
✅ Zustand store for state management  
✅ Type-safe interfaces and utilities  
✅ Comprehensive error handling  

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Zustand** - State management
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Vitest** - Testing framework
- **React Testing Library** - Component testing

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui base components
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── skeleton.tsx
│   └── UserCard/              # UserCard component
│       ├── UserCard.tsx       # Main component
│       ├── UserCard.types.ts  # TypeScript types
│       ├── UserCard.test.tsx  # Unit tests
│       └── index.ts
├── pages/
│   └── Users/                 # Users page
│       ├── Users.tsx          # Main page component
│       ├── Users.test.tsx     # Integration test
│       └── index.ts
├── store/
│   └── useUsersStore.ts       # Zustand store
├── hooks/
│   └── useUsers.ts            # Custom hook
├── services/
│   └── api.ts                 # API service
├── types/
│   └── user.types.ts          # Type definitions
├── utils/
│   ├── mappers.ts             # Data transformation
│   └── badge-variants.ts      # Badge styling logic
├── lib/
│   └── utils.ts               # Utility functions
├── App.tsx
└── main.tsx
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/MarioDev64/userscards.git
cd southworks
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser at `http://localhost:5173`

## 🧪 Testing

Run all tests:
```bash
npm run test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with UI:
```bash
npm run test:ui
```

Run tests once (CI mode):
```bash
npm run test:run
```

### Test Coverage

- ✅ **UserCard Component Tests** - 6 tests covering all variants and props
- ✅ **Users Page Tests** - Integration test for filtering functionality

## 🎯 Key Components

### UserCard Component

A reusable card component with two layout variants:

#### Compact Variant (Mobile)
```tsx
<UserCard
  name="John Doe"
  role="Software Engineer"
  status="active"
  avatarUrl="https://..."
  variant="compact"
/>
```

#### Full Variant (Desktop)
```tsx
<UserCard
  name="John Doe"
  role="Software Engineer"
  status="active"
  avatarUrl="https://..."
  variant="full"
  email="john@example.com"
  phone="+1234567890"
  website="example.com"
/>
```

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `name` | `string` | Yes | User's full name |
| `role` | `string` | Yes | User's role/position |
| `status` | `'active' \| 'inactive' \| 'away'` | Yes | User's current status |
| `avatarUrl` | `string` | Yes | URL for user's avatar |
| `variant` | `'compact' \| 'full'` | No | Layout variant (default: 'full') |
| `email` | `string` | No | User's email (shown in full variant) |
| `phone` | `string` | No | User's phone (shown in full variant) |
| `website` | `string` | No | User's website (shown in full variant) |
| `className` | `string` | No | Additional CSS classes |

## 🎨 Design System

The project uses a custom design system built with:

- **Tailwind CSS** for utility-first styling
- **shadcn/ui** for consistent, accessible components
- **CSS Variables** for theme customization
- **Responsive breakpoints**: mobile (`< 640px`), tablet (`640px+`), desktop (`1024px+`)

### Color Tokens

- Status colors: `success`, `warning`, `inactive`
- UI colors: `primary`, `secondary`, `muted`, `accent`
- State colors: `destructive`, `border`, `input`, `ring`

## 📊 State Management

Uses Zustand for simple, scalable state management:

```typescript
const { 
  users,              // All users
  filteredUsers,      // Filtered results
  isLoading,          // Loading state
  error,              // Error state
  searchQuery,        // Current search
  setSearchQuery,     // Update search
  fetchUsers          // Fetch data
} = useUsers()
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests in watch mode
- `npm run test:run` - Run tests once
- `npm run test:ui` - Open Vitest UI

## 📝 Code Quality

- **TypeScript** strict mode enabled
- **ESLint** for code linting
- **Vitest** for unit and integration testing
- **JSDoc** comments for component documentation
- **Type-safe** API responses and state management

## 🌐 API Integration

Fetches user data from JSONPlaceholder:
- Endpoint: `https://jsonplaceholder.typicode.com/users`
- Transforms API response to application model
- Generates avatars using DiceBear API
- Deterministic status assignment based on user ID

## 📱 Responsive Behavior

- **Mobile** (`< 640px`): Single column, compact variant
- **Tablet** (`640px - 1024px`): 2-column grid, full variant
- **Desktop** (`1024px+`): 3-column grid, full variant

## 🎓 Learning Highlights

This project demonstrates:

1. **Component Design**: Reusable, documented, and type-safe components
2. **State Management**: Global state with Zustand
3. **Custom Hooks**: Encapsulated logic with `useUsers()`
4. **Testing**: Unit and integration tests with RTL
5. **Type Safety**: Full TypeScript coverage
6. **API Integration**: Real data fetching with error handling
7. **Responsive Design**: Mobile-first approach
8. **Design System**: Consistent UI with tokens and components

## 👤 Author

Mario Torres

## 📄 License

This project was created as a technical assessment for Southworks.

---

Built with ❤️ using React, TypeScript, and modern web technologies.