import type { AuthProvider } from "./auth";
import type { StorageProvider } from "./storage";
import { config } from "../config";
import { LocalAuthProvider } from "./implementations/local-auth";
import { ReplitStorageProvider } from "./implementations/replit-storage";
import { S3StorageProvider } from "./implementations/s3-storage";

export function createAuthProvider(): AuthProvider {
  return new LocalAuthProvider();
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
