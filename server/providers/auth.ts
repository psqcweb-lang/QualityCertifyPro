import type { Express, Request, Response, NextFunction } from "express";

export interface AuthUser {
  id: string;
  email?: string;
  name?: string;
  [key: string]: any;
}

export interface AuthProvider {
  initialize(app: Express): Promise<void>;
  
  ensureAuthenticated(
    req: Request,
    res: Response,
    next: NextFunction
  ): void;
  
  getCurrentUser(req: Request): AuthUser | null;
  
  handleLogin(req: Request, res: Response, next: NextFunction): void;
  
  handleCallback(req: Request, res: Response, next: NextFunction): void;
  
  handleLogout(req: Request, res: Response): void;
  
  checkAuthStatus(req: Request, res: Response): void;
}

export abstract class BaseAuthProvider implements AuthProvider {
  abstract initialize(app: Express): Promise<void>;
  abstract ensureAuthenticated(req: Request, res: Response, next: NextFunction): void;
  abstract getCurrentUser(req: Request): AuthUser | null;
  abstract handleLogin(req: Request, res: Response, next: NextFunction): void;
  abstract handleCallback(req: Request, res: Response, next: NextFunction): void;
  abstract handleLogout(req: Request, res: Response): void;
  
  checkAuthStatus(req: Request, res: Response): void {
    const user = this.getCurrentUser(req);
    if (user) {
      res.json({ authenticated: true, user });
    } else {
      res.json({ authenticated: false });
    }
  }
}
