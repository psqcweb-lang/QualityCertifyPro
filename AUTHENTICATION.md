# Authentication Implementation Guide

This application uses **local username/password authentication** with session-based login.

## Overview

The authentication system is simplified and production-ready for deployments where you manage your own user accounts:

- **Provider**: Local authentication with bcrypt-hashed passwords
- **Session Storage**: PostgreSQL-backed session store
- **Login Form**: Built-in login page at `/login`
- **Default Admin**: Username `admin`, Password `admin123`

## How It Works

1. Users visit `/login` and enter their username and password
2. Backend validates credentials against the database (bcrypt password comparison)
3. On successful login, a session is created and stored in PostgreSQL
4. Admin routes check for valid sessions and redirect to `/login` if not authenticated
5. Sessions persist across page reloads until logout or expiration

## Default Admin User

The application includes a default admin user:

```
Username: admin
Password: admin123
```

**Important**: Change the default password immediately after deployment!

## Creating Additional Users

To create new admin users, run the included script:

```bash
npm run create-admin
```

Or manually insert into the database:

```sql
INSERT INTO users (id, username, password)
VALUES (
  gen_random_uuid(),
  'your-username',
  '$2b$10$hashed_password_here'
);
```

To generate a bcrypt hash for a password:

```bash
node -e "const bcrypt = require('bcrypt'); bcrypt.hash('your-password', 10).then(console.log)"
```

## File Structure

```
server/
├── providers/
│   ├── auth.ts                              # AuthProvider interface
│   ├── factory.ts                           # Creates LocalAuthProvider instance
│   └── implementations/
│       └── local-auth.ts                    # Local authentication implementation
├── config.ts                                # Always uses 'local' provider
└── routes.ts                                # Protected routes with ensureAuthenticated

client/src/pages/
└── Login.tsx                                # Login form UI
```

## Authentication Flow

### Login Flow

1. User submits credentials via `/login` form
2. Frontend POSTs to `/api/login` with `{ username, password }`
3. Backend validates credentials using `LocalAuthProvider.login()`
4. On success, Passport creates session and returns `{ success: true, returnTo: "/admin" }`
5. Frontend redirects to admin dashboard
6. Session cookie persists authentication

### Protected Routes

All admin routes use `ensureAuthenticated` middleware:

```typescript
app.get(
  "/api/admin/carousel-slides",
  (req, res, next) => authProvider.ensureAuthenticated(req, res, next),
  async (req, res) => {
    // Only authenticated users can access this
  }
);
```

### Logout Flow

1. User clicks logout button
2. Frontend POSTs to `/api/logout`
3. Backend destroys session
4. Frontend redirects to login page

## Security Features

- **Bcrypt Password Hashing**: All passwords are hashed with bcrypt (10 rounds)
- **Session Secret Validation**: Prevents weak session secrets in production
- **PostgreSQL Session Store**: Sessions persist across server restarts
- **Secure Cookies**: Automatically enabled in production environments
- **CSRF Protection**: Consider adding for production deployments

## Environment Variables

```bash
# Required
DATABASE_URL=postgresql://...
SESSION_SECRET=your-random-secret-key

# Auto-configured (no action needed)
# The app always uses local authentication
```

## Testing Authentication

After deployment, verify:

1. ✅ Can access `/login` page
2. ✅ Can log in with `admin` / `admin123`
3. ✅ Redirects to `/admin` after successful login
4. ✅ Can access admin routes when logged in
5. ✅ Redirects to `/login` when accessing admin routes while logged out
6. ✅ Session persists after page refresh
7. ✅ Can log out successfully

## Troubleshooting

### "Invalid credentials" error

- Verify username and password are correct
- Check that the user exists in the database: `SELECT * FROM users;`
- Ensure password is bcrypt-hashed

### Session not persisting

- Verify `SESSION_SECRET` is set in environment
- Check that the `session` table exists in PostgreSQL
- Ensure cookies are enabled in browser

### Redirects to login immediately after login

- Check browser console for errors
- Verify session middleware is configured correctly
- Ensure DATABASE_URL is valid

## Extending Authentication

The architecture uses an `AuthProvider` interface for future extensibility. To add other authentication methods (OAuth, SAML, etc.):

1. Create a new provider implementing `AuthProvider` interface
2. Update `createAuthProvider()` in `server/providers/factory.ts`
3. Update configuration in `server/config.ts`

The interface is designed to be simple but extensible.
