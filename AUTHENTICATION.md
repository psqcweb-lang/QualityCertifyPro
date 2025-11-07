# Authentication Implementation Guide

The application uses a provider-based authentication system that makes it easy to swap between different authentication methods.

## Current Implementation

### On Replit
The application uses **Replit Auth** (OpenID Connect) which is automatically configured and works out of the box.

### On Other Platforms
The application falls back to a **basic local auth provider** which is NOT production-ready. For production deployments, you should implement one of the recommended solutions below.

## Recommended Authentication Solutions

### Option 1: Remove Authentication (Internal Tools Only)

If your application is only for internal use or will be deployed in a private network:

1. Remove or comment out authentication middleware from protected routes in `server/routes.ts`:
   ```typescript
   // Before:
   app.get("/api/admin/carousel-slides", (req, res, next) => authProvider.ensureAuthenticated(req, res, next), async (req, res) => {
   
   // After:
   app.get("/api/admin/carousel-slides", async (req, res) => {
   ```

2. Remove the login check from `client/src/pages/AdminLayout.tsx`

**Warning**: Only do this for applications that are not publicly accessible.

---

### Option 2: Implement Auth.js (Recommended)

[Auth.js](https://authjs.dev/) (formerly NextAuth.js) is a comprehensive authentication library that supports:
- OAuth providers (Google, GitHub, Facebook, etc.)
- Email/password authentication
- Magic links
- Session management

**Implementation Steps**:

1. Install Auth.js:
   ```bash
   npm install next-auth @auth/core
   ```

2. Create a new auth provider in `server/providers/implementations/authjs-provider.ts`:
   ```typescript
   import { BaseAuthProvider } from "../auth";
   import type { Express, Request, Response, NextFunction } from "express";
   import { Auth } from "@auth/core";
   import Google from "@auth/core/providers/google";
   
   export class AuthJsProvider extends BaseAuthProvider {
     async initialize(app: Express): Promise<void> {
       // Setup Auth.js with your providers
       // See: https://authjs.dev/getting-started
     }
     
     // Implement required methods...
   }
   ```

3. Update `server/providers/factory.ts`:
   ```typescript
   case 'authjs':
     return new AuthJsProvider();
   ```

4. Set environment variables:
   ```bash
   AUTH_PROVIDER=authjs
   NEXTAUTH_SECRET=your-secret-key
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   ```

**Resources**:
- [Auth.js Documentation](https://authjs.dev/)
- [Auth.js Express Guide](https://authjs.dev/reference/express)

---

### Option 3: Auth0

[Auth0](https://auth0.com/) is a managed authentication service that handles everything for you.

**Implementation Steps**:

1. Create an Auth0 account and application
2. Install Auth0 SDK:
   ```bash
   npm install express-openid-connect
   ```

3. Create an Auth0 provider similar to the Replit Auth provider:
   ```typescript
   import { BaseAuthProvider } from "../auth";
   import { auth } from "express-openid-connect";
   
   export class Auth0Provider extends BaseAuthProvider {
     async initialize(app: Express): Promise<void> {
       app.use(auth({
         authRequired: false,
         auth0Logout: true,
         secret: process.env.AUTH0_SECRET,
         baseURL: process.env.BASE_URL,
         clientID: process.env.AUTH0_CLIENT_ID,
         issuerBaseURL: process.env.AUTH0_DOMAIN,
       }));
     }
     
     // Implement required methods...
   }
   ```

4. Set environment variables:
   ```bash
   AUTH_PROVIDER=auth0
   AUTH0_SECRET=your-secret
   AUTH0_CLIENT_ID=your-client-id
   AUTH0_DOMAIN=https://your-tenant.auth0.com
   BASE_URL=https://your-app.com
   ```

**Resources**:
- [Auth0 Quickstart](https://auth0.com/docs/quickstart/webapp/nodejs)

---

### Option 4: Clerk

[Clerk](https://clerk.com/) is another managed authentication service with great developer experience.

**Implementation Steps**:

1. Create a Clerk account and application
2. Install Clerk SDK:
   ```bash
   npm install @clerk/clerk-sdk-node @clerk/clerk-react
   ```

3. Implement Clerk provider and middleware
4. Set environment variables as per Clerk documentation

**Resources**:
- [Clerk Documentation](https://clerk.com/docs)

---

### Option 5: Supabase Auth

If you're using Supabase for your database, you can also use Supabase Auth.

**Implementation Steps**:

1. Install Supabase client:
   ```bash
   npm install @supabase/supabase-js
   ```

2. Create a Supabase auth provider
3. Use Supabase Auth UI for frontend

**Resources**:
- [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)

---

## Local Auth Provider (Development Only)

The built-in `LocalAuthProvider` is a minimal session-based authentication system for development and testing purposes only.

**Limitations**:
- No frontend login form included
- No password reset functionality
- No user registration flow
- Not suitable for production use

**When to use**:
- Local development
- Testing authentication flows
- Proof of concept

**What you need to implement**:
1. A login form in the frontend
2. POST endpoint for credentials
3. User registration system
4. Password reset flow

**Example login form** (you would need to create this):
```typescript
// client/src/pages/Login.tsx
function Login() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: e.target.username.value,
        password: e.target.password.value,
      }),
    });
    const data = await response.json();
    if (data.success) {
      window.location.href = data.returnTo || '/admin';
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input name="username" type="text" placeholder="Username" />
      <input name="password" type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}
```

---

## Implementation Checklist

When implementing a new authentication provider:

- [ ] Create provider class implementing `AuthProvider` interface
- [ ] Add provider to factory in `server/providers/factory.ts`
- [ ] Update frontend to work with new auth flow
- [ ] Add environment variables to `.env.example`
- [ ] Update `DEPLOYMENT.md` with instructions
- [ ] Test login flow end-to-end
- [ ] Test logout functionality
- [ ] Test protected routes
- [ ] Verify session persistence

---

## Testing Authentication

After implementing authentication:

1. Test login flow
2. Test logout flow
3. Test accessing protected routes while not logged in (should redirect/deny)
4. Test accessing protected routes while logged in (should succeed)
5. Test session persistence (refresh page, should stay logged in)
6. Test session expiration

---

## Need Help?

- Check the existing provider implementations in `server/providers/implementations/`
- Review the `AuthProvider` interface in `server/providers/auth.ts`
- Look at how routes are protected in `server/routes.ts`
- Consult the documentation for your chosen authentication service
