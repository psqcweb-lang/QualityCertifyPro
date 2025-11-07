import * as client from "openid-client";
import { Strategy, type VerifyFunction } from "openid-client/passport";
import passport from "passport";
import type { Express, Request, Response, NextFunction } from "express";
import memoize from "memoizee";
import { BaseAuthProvider, type AuthUser } from "../auth";
import { storage } from "../../storage";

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

export class ReplitAuthProvider extends BaseAuthProvider {
  private getOidcConfig = memoize(
    async () => {
      return await client.discovery(
        new URL(process.env.ISSUER_URL ?? "https://replit.com/oidc"),
        process.env.REPL_ID!
      );
    },
    { maxAge: 3600 * 1000 }
  );

  private registeredStrategies = new Set<string>();

  async initialize(app: Express): Promise<void> {
    app.use(passport.initialize());
    app.use(passport.session());

    const config = await this.getOidcConfig();

    const verify: VerifyFunction = async (
      tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers,
      verified: passport.AuthenticateCallback
    ) => {
      const user = {};
      this.updateUserSession(user, tokens);
      await this.upsertUser(tokens.claims());
      verified(null, user);
    };

    passport.serializeUser((user: Express.User, cb) => cb(null, user));
    passport.deserializeUser((user: Express.User, cb) => cb(null, user));

    this.ensureStrategy = (domain: string, protocol: string) => {
      const strategyName = `replitauth:${domain}`;
      if (!this.registeredStrategies.has(strategyName)) {
        const strategy = new Strategy(
          {
            name: strategyName,
            config,
            scope: "openid email profile offline_access",
            callbackURL: `${protocol}://${domain}/api/callback`,
          },
          verify,
        );
        passport.use(strategy);
        this.registeredStrategies.add(strategyName);
      }
    };
  }

  private ensureStrategy!: (domain: string, protocol: string) => void;

  private updateUserSession(
    user: any,
    tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers
  ) {
    user.claims = tokens.claims();
    user.access_token = tokens.access_token;
    user.refresh_token = tokens.refresh_token;
    user.expires_at = user.claims?.exp;
  }

  private async upsertUser(claims: any) {
    await storage.upsertUser({
      id: claims["sub"],
      email: claims["email"],
      firstName: claims["first_name"],
      lastName: claims["last_name"],
      profileImageUrl: claims["profile_image_url"],
    });
  }

  ensureAuthenticated(req: Request, res: Response, next: NextFunction): void {
    const user = req.user as any;

    if (!req.isAuthenticated() || !user.expires_at) {
      if (req.session && !req.originalUrl.startsWith('/api/')) {
        req.session.returnTo = req.originalUrl;
      }
      return res.status(401).json({ message: "Unauthorized" });
    }

    const now = Math.floor(Date.now() / 1000);
    if (now <= user.expires_at) {
      return next();
    }

    const refreshToken = user.refresh_token;
    if (!refreshToken) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    this.getOidcConfig()
      .then(config => client.refreshTokenGrant(config, refreshToken))
      .then(tokenResponse => {
        this.updateUserSession(user, tokenResponse);
        next();
      })
      .catch(() => {
        res.status(401).json({ message: "Unauthorized" });
      });
  }

  getCurrentUser(req: Request): AuthUser | null {
    if (req.isAuthenticated() && req.user) {
      const user = req.user as any;
      return {
        id: user.claims?.sub,
        email: user.claims?.email,
        name: user.claims?.first_name && user.claims?.last_name
          ? `${user.claims.first_name} ${user.claims.last_name}`
          : user.claims?.email,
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
    this.ensureStrategy(req.hostname, req.protocol);
    passport.authenticate(`replitauth:${req.hostname}`, {
      prompt: "login consent",
      scope: ["openid", "email", "profile", "offline_access"],
    })(req, res, next);
  }

  handleCallback(req: Request, res: Response, next: NextFunction): void {
    this.ensureStrategy(req.hostname, req.protocol);
    passport.authenticate(`replitauth:${req.hostname}`, (err, user, info) => {
      if (err) {
        return next(err);
      }
      if (!user) {
        return res.redirect("/api/login");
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
        return res.redirect(returnTo);
      });
    })(req, res, next);
  }

  handleLogout(req: Request, res: Response): void {
    req.logout(() => {
      this.getOidcConfig().then(config => {
        res.redirect(
          client.buildEndSessionUrl(config, {
            client_id: process.env.REPL_ID!,
            post_logout_redirect_uri: `${req.protocol}://${req.hostname}`,
          }).href
        );
      });
    });
  }
}
