import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import type { Express, Request, Response, NextFunction } from "express";
import { BaseAuthProvider, type AuthUser } from "../auth";
import { storage } from "../../storage";
import bcrypt from "bcrypt";

function sanitizeReturnTo(returnTo: string | undefined): string {
  if (!returnTo || typeof returnTo !== 'string') {
    return '/admin';
  }
  if (returnTo.startsWith('/') && !returnTo.startsWith('//') && !returnTo.includes('\\')) {
    try {
      const url = new URL(returnTo, 'http://localhost');
      if (url.pathname === returnTo) {
        return returnTo;
      }
    } catch (e) {
      return '/admin';
    }
  }
  return '/admin';
}

export class LocalAuthProvider extends BaseAuthProvider {
  async initialize(app: Express): Promise<void> {
    app.use(passport.initialize());
    app.use(passport.session());

    passport.use(
      new LocalStrategy(async (username, password, done) => {
        try {
          console.log('[LOCAL-AUTH] Login attempt:', { username });
          const users = await storage.getAllUsers();
          console.log('[LOCAL-AUTH] Found users:', users.length);
          const user = users.find(u => u.email === username || u.username === username);
          
          if (!user) {
            console.log('[LOCAL-AUTH] User not found');
            return done(null, false, { message: "Invalid credentials" });
          }
          
          console.log('[LOCAL-AUTH] User found:', { id: user.id, username: user.username, hasPassword: !!user.password });
          
          if (!user.password) {
            console.log('[LOCAL-AUTH] User has no password');
            return done(null, false, { message: "Invalid credentials" });
          }

          const isValid = await bcrypt.compare(password, user.password);
          console.log('[LOCAL-AUTH] Password valid:', isValid);
          if (!isValid) {
            return done(null, false, { message: "Invalid credentials" });
          }

          console.log('[LOCAL-AUTH] Login successful');
          return done(null, {
            id: user.id,
            email: user.email,
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
          });
        } catch (error) {
          console.error('[LOCAL-AUTH] Error:', error);
          return done(error);
        }
      })
    );

    passport.serializeUser((user: Express.User, cb) => cb(null, user));
    passport.deserializeUser((user: Express.User, cb) => cb(null, user));
  }

  ensureAuthenticated(req: Request, res: Response, next: NextFunction): void {
    if (!req.isAuthenticated()) {
      if (req.session && !req.originalUrl.startsWith('/api/')) {
        req.session.returnTo = req.originalUrl;
      }
      return res.status(401).json({ message: "Unauthorized" });
    }
    next();
  }

  getCurrentUser(req: Request): AuthUser | null {
    if (req.isAuthenticated() && req.user) {
      const user = req.user as any;
      return {
        id: user.id,
        email: user.email,
        name: user.firstName && user.lastName
          ? `${user.firstName} ${user.lastName}`
          : user.username || user.email,
      };
    }
    return null;
  }

  handleLogin(req: Request, res: Response, next: NextFunction): void {
    if (req.query.returnTo && typeof req.query.returnTo === 'string') {
      const returnTo = sanitizeReturnTo(req.query.returnTo);
      if (req.session) {
        req.session.returnTo = returnTo;
      }
    }
    
    passport.authenticate('local', (err: any, user: any, info: any) => {
      if (err) {
        return next(err);
      }
      if (!user) {
        return res.status(401).json({ message: info?.message || "Authentication failed" });
      }
      req.logIn(user, (loginErr) => {
        if (loginErr) {
          return next(loginErr);
        }
        const rawReturnTo = req.session?.returnTo;
        const returnTo = sanitizeReturnTo(rawReturnTo);
        if (req.session) {
          delete req.session.returnTo;
        }
        return res.json({ success: true, returnTo });
      });
    })(req, res, next);
  }

  handleCallback(req: Request, res: Response, next: NextFunction): void {
    res.redirect('/admin');
  }

  handleLogout(req: Request, res: Response): void {
    req.logout(() => {
      res.redirect('/');
    });
  }
}
