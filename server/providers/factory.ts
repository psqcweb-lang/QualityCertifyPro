import type { AuthProvider } from "./auth";
import type { StorageProvider } from "./storage";
import { config } from "../config";
import { ReplitAuthProvider } from "./implementations/replit-auth";
import { LocalAuthProvider } from "./implementations/local-auth";
import { ReplitStorageProvider } from "./implementations/replit-storage";
import { S3StorageProvider } from "./implementations/s3-storage";

export function createAuthProvider(): AuthProvider {
  switch (config.auth.provider) {
    case 'replit':
      return new ReplitAuthProvider();
    case 'local':
      return new LocalAuthProvider();
    case 'authjs':
      throw new Error('Auth.js provider not yet implemented');
    default:
      throw new Error(`Unknown auth provider: ${config.auth.provider}`);
  }
}

export function createStorageProvider(): StorageProvider {
  switch (config.storage.provider) {
    case 'replit':
      return new ReplitStorageProvider();
    case 's3':
      return new S3StorageProvider();
    default:
      throw new Error(`Unknown storage provider: ${config.storage.provider}`);
  }
}
