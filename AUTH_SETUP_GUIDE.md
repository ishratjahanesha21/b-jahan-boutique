# NextAuth.js Authentication Setup Guide

## Overview
This guide explains how the NextAuth.js authentication system is implemented in the LUXE Women application.

## Architecture

### 1. NextAuth Configuration (`app/api/auth/[...nextauth]/route.ts`)
- Uses Credentials Provider for email/password authentication
- JWT-based sessions (not database sessions)
- Token callbacks store user data in JWT
- Session maxAge: 30 days
- Protected pages redirect to `/auth/signin` on error

### 2. Database Models (`prisma/schema.prisma`)
- **User**: Stores first name, last name, email, hashed password, phone, DOB
- **Address**: Multiple addresses per user (home, work, etc.)
- **Order**: Complete order history with items
- **OrderItem**: Individual items in orders
- **WishlistItem**: Saved products for later
- **UserRewards**: Points and tier system

### 3. API Routes

#### Sign Up (`app/api/auth/signup/route.ts`)
- POST endpoint to create new user
- Validates email uniqueness
- Hashes password with bcrypt
- Returns error if email already exists

#### Sign In (`app/api/auth/[...nextauth]/route.ts`)
- Credentials provider validates email/password
- Compares against hashed password in database
- Returns JWT token on success
- Stores user info in token via callbacks

### 4. Protected Routes (`middleware.ts`)
Routes that require authentication:
- `/profile/*` - User profile
- `/cart/*` - Shopping cart
- `/checkout/*` - Checkout page
- `/admin/*` - Admin dashboard
- `/wishlist/*` - Wishlist

Users not logged in will be redirected to signin page.

### 5. Auth Forms

#### Sign In Form (`components/auth/signin-form.tsx`)
- Email and password inputs
- "Remember me" checkbox
- Error message display
- Calls `signIn("credentials", ...)` from NextAuth
- Redirects to profile on success

#### Sign Up Form (`components/auth/signup-form.tsx`)
- First name, last name, email, password
- Password confirmation validation
- Terms & newsletter checkbox
- Calls `/api/auth/signup` to create user
- Auto-signs in after account creation

## Setup Instructions

### 1. Install Dependencies
\`\`\`bash
npm install next-auth@5 @prisma/client bcryptjs
npm install -D prisma
\`\`\`

### 2. Set Environment Variables
Copy `.env.local` and update:
\`\`\`
NEXTAUTH_SECRET=<generate-with: openssl rand -base64 32>
NEXTAUTH_URL=http://localhost:3000
DATABASE_URL=postgresql://...
\`\`\`

Generate a secure secret:
\`\`\`bash
openssl rand -base64 32
\`\`\`

### 3. Setup Database
\`\`\`bash
# Generate Prisma client
npx prisma generate

# Create database and tables
npx prisma migrate dev --name init

# Seed test data (optional)
npx prisma db seed
\`\`\`

### 4. Test Authentication
1. Go to `http://localhost:3000/auth/signup`
2. Create a new account
3. You'll be auto-signed in and redirected to `/profile`
4. Sign out and test sign-in flow

## Key Features

### Password Security
- Bcrypt hashing with salt rounds: 10
- Passwords never stored in plain text
- Password comparison uses timing-safe bcrypt

### Session Management
- JWT-based (stateless)
- 30-day expiration
- Refresh tokens handled automatically by NextAuth
- Session data includes user profile info

### Error Handling
- Duplicate email detection
- Invalid credentials feedback
- Form validation before submission
- API error responses

### User Data Flow
1. User signs up → API creates user in database
2. User signs in → NextAuth validates credentials
3. Token created with user data via JWT callback
4. Session callback adds user info to session
5. Protected pages access user via `useSession()` hook

## Connecting to UI Components

### Use Session Hook
\`\`\`tsx
import { useSession } from "next-auth/react"

export function MyComponent() {
  const { data: session } = useSession()
  
  if (session?.user) {
    return <p>Welcome, {session.user.firstName}</p>
  }
}
\`\`\`

### Sign Out
\`\`\`tsx
import { signOut } from "next-auth/react"

<button onClick={() => signOut({ callbackUrl: "/" })}>
  Sign Out
</button>
\`\`\`

## Database Schema Details

### User Table
- `id`: Unique identifier (CUID)
- `email`: Unique email
- `password`: Hashed password
- `firstName`, `lastName`: User name
- `phone`: Optional phone number
- `dateOfBirth`: Optional DOB
- `createdAt`, `updatedAt`: Timestamps

### Relationships
- User → Addresses (1 to many)
- User → Orders (1 to many)
- User → WishlistItem (1 to many)
- User → UserRewards (1 to 1)
- Order → OrderItem (1 to many)

## Next Steps

1. **Add Social Authentication**: Update provider config with Google/Facebook credentials
2. **Email Verification**: Add email verification tokens and flow
3. **Password Reset**: Create forgot password API route
4. **2FA**: Implement two-factor authentication
5. **Admin Dashboard**: Connect admin pages to user management
