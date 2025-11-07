import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "crypto";
import { BaseStorageProvider, type UploadUrlResult, type NormalizePathResult } from "../storage";
import { config } from "../../config";

export class S3StorageProvider extends BaseStorageProvider {
  private client: S3Client;
  private bucket: string;
  private region: string;
  private baseUrl: string;

  constructor() {
    super();
    
    this.bucket = config.storage.s3Bucket!;
    this.region = config.storage.s3Region!;
    
    const clientConfig: any = {
      region: this.region,
    };

    if (config.storage.s3AccessKeyId && config.storage.s3SecretAccessKey) {
      clientConfig.credentials = {
        accessKeyId: config.storage.s3AccessKeyId,
        secretAccessKey: config.storage.s3SecretAccessKey,
      };
    }

    if (config.storage.s3Endpoint) {
      clientConfig.endpoint = config.storage.s3Endpoint;
      clientConfig.forcePathStyle = true;
      this.baseUrl = config.storage.s3Endpoint;
    } else {
      this.baseUrl = `https://${this.bucket}.s3.${this.region}.amazonaws.com`;
    }

    this.client = new S3Client(clientConfig);
  }

  async initialize(): Promise<void> {
    if (!this.bucket) {
      throw new Error("S3_BUCKET environment variable is required");
    }
  }

  async generateUploadUrl(
    filename: string,
    contentType: string,
    isPublic?: boolean
  ): Promise<UploadUrlResult> {
    const key = `uploads/${randomUUID()}/${filename}`;

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: contentType,
      ACL: isPublic ? 'public-read' : 'private',
    });

    const uploadUrl = await getSignedUrl(this.client, command, { expiresIn: 900 });

    return {
      uploadUrl,
      key,
      publicUrl: this.getPublicUrl(key),
    };
  }

  async normalizePath(key: string): Promise<NormalizePathResult> {
    let normalizedKey = key;
    
    if (key.startsWith('http://') || key.startsWith('https://')) {
      try {
        const url = new URL(key);
        if (url.hostname.includes('s3') || url.hostname.includes(this.bucket)) {
          normalizedKey = url.pathname.replace(/^\//, '');
          if (normalizedKey.startsWith(this.bucket + '/')) {
            normalizedKey = normalizedKey.slice(this.bucket.length + 1);
          }
        }
      } catch (e) {
        // Invalid URL, use as-is
      }
    }

    return {
      normalizedPath: normalizedKey,
      publicUrl: this.getPublicUrl(normalizedKey),
    };
  }

  getPublicUrl(key: string): string {
    const cleanKey = key.replace(/^\//, '');
    if (config.storage.s3Endpoint) {
      return `${this.baseUrl}/${this.bucket}/${cleanKey}`;
    }
    return `${this.baseUrl}/${cleanKey}`;
  }

  async setPublicRead(key: string): Promise<void> {
    // S3 public ACL is set during upload
    // This method is optional for S3 since we set ACL during presigned URL generation
  }
}
