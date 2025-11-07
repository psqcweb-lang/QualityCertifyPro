export interface UploadUrlResult {
  uploadUrl: string;
  key: string;
  publicUrl?: string;
}

export interface NormalizePathResult {
  normalizedPath: string;
  publicUrl: string;
}

export interface StorageProvider {
  initialize(): Promise<void>;
  
  generateUploadUrl(
    filename: string,
    contentType: string,
    isPublic?: boolean
  ): Promise<UploadUrlResult>;
  
  normalizePath(key: string): Promise<NormalizePathResult>;
  
  getPublicUrl(key: string): string;
  
  setPublicRead?(key: string): Promise<void>;
}

export abstract class BaseStorageProvider implements StorageProvider {
  abstract initialize(): Promise<void>;
  abstract generateUploadUrl(
    filename: string,
    contentType: string,
    isPublic?: boolean
  ): Promise<UploadUrlResult>;
  abstract normalizePath(key: string): Promise<NormalizePathResult>;
  abstract getPublicUrl(key: string): string;
  
  async setPublicRead(key: string): Promise<void> {
    // Optional: Override in implementations that support ACL
  }
}
