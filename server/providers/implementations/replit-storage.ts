import { Storage, File } from "@google-cloud/storage";
import { randomUUID } from "crypto";
import { BaseStorageProvider, type UploadUrlResult, type NormalizePathResult } from "../storage";
import {
  ObjectAclPolicy,
  ObjectPermission,
  canAccessObject,
  getObjectAclPolicy,
  setObjectAclPolicy,
} from "../../objectAcl";

const REPLIT_SIDECAR_ENDPOINT = "http://127.0.0.1:1106";

export class ReplitStorageProvider extends BaseStorageProvider {
  private client: Storage;
  
  constructor() {
    super();
    this.client = new Storage({
      credentials: {
        audience: "replit",
        subject_token_type: "access_token",
        token_url: `${REPLIT_SIDECAR_ENDPOINT}/token`,
        type: "external_account",
        credential_source: {
          url: `${REPLIT_SIDECAR_ENDPOINT}/credential`,
          format: {
            type: "json",
            subject_token_field_name: "access_token",
          },
        },
        universe_domain: "googleapis.com",
      },
      projectId: "",
    });
  }

  async initialize(): Promise<void> {
    // Verify environment variables are set
    if (!process.env.PUBLIC_OBJECT_SEARCH_PATHS) {
      throw new Error(
        "PUBLIC_OBJECT_SEARCH_PATHS not set. Create a bucket in 'Object Storage' " +
          "tool and set PUBLIC_OBJECT_SEARCH_PATHS env var."
      );
    }
    if (!process.env.PRIVATE_OBJECT_DIR) {
      throw new Error(
        "PRIVATE_OBJECT_DIR not set. Create a bucket in 'Object Storage' " +
          "tool and set PRIVATE_OBJECT_DIR env var."
      );
    }
  }

  async generateUploadUrl(
    filename: string,
    contentType: string,
    isPublic?: boolean
  ): Promise<UploadUrlResult> {
    const privateObjectDir = process.env.PRIVATE_OBJECT_DIR!;
    const objectId = randomUUID();
    const fullPath = `${privateObjectDir}/uploads/${objectId}`;
    const { bucketName, objectName } = this.parseObjectPath(fullPath);

    const uploadUrl = await this.signObjectURL({
      bucketName,
      objectName,
      method: "PUT",
      ttlSec: 900,
    });

    return {
      uploadUrl,
      key: fullPath,
      publicUrl: this.getPublicUrl(fullPath),
    };
  }

  async normalizePath(key: string): Promise<NormalizePathResult> {
    const normalizedPath = this.normalizeObjectEntityPath(key);
    return {
      normalizedPath,
      publicUrl: this.getPublicUrl(normalizedPath),
    };
  }

  getPublicUrl(key: string): string {
    if (key.startsWith('/objects/')) {
      return key;
    }
    
    const privateObjectDir = process.env.PRIVATE_OBJECT_DIR!;
    if (!key.startsWith(privateObjectDir)) {
      return key;
    }

    const entityId = key.slice(privateObjectDir.length).replace(/^\/+/, '');
    return `/objects/${entityId}`;
  }

  async setPublicRead(key: string): Promise<void> {
    const file = await this.getObjectEntityFile(this.getPublicUrl(key));
    const aclPolicy: ObjectAclPolicy = {
      owner: "system",
      visibility: "public",
    };
    await setObjectAclPolicy(file, aclPolicy);
  }

  private parseObjectPath(path: string): { bucketName: string; objectName: string } {
    if (!path.startsWith("/")) {
      path = `/${path}`;
    }
    const pathParts = path.split("/");
    if (pathParts.length < 3) {
      throw new Error("Invalid path: must contain at least a bucket name");
    }

    const bucketName = pathParts[1];
    const objectName = pathParts.slice(2).join("/");

    return { bucketName, objectName };
  }

  private async signObjectURL({
    bucketName,
    objectName,
    method,
    ttlSec,
  }: {
    bucketName: string;
    objectName: string;
    method: "GET" | "PUT" | "DELETE" | "HEAD";
    ttlSec: number;
  }): Promise<string> {
    const request = {
      bucket_name: bucketName,
      object_name: objectName,
      method,
      expires_at: new Date(Date.now() + ttlSec * 1000).toISOString(),
    };
    const response = await fetch(
      `${REPLIT_SIDECAR_ENDPOINT}/object-storage/signed-object-url`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      }
    );
    if (!response.ok) {
      throw new Error(
        `Failed to sign object URL, errorcode: ${response.status}, ` +
          `make sure you're running on Replit`
      );
    }

    const { signed_url: signedURL } = await response.json();
    return signedURL;
  }

  private async getObjectEntityFile(objectPath: string): Promise<File> {
    if (!objectPath.startsWith("/objects/")) {
      throw new Error("Object not found");
    }

    const parts = objectPath.slice(1).split("/");
    if (parts.length < 2) {
      throw new Error("Object not found");
    }

    const entityId = parts.slice(1).join("/");
    let entityDir = process.env.PRIVATE_OBJECT_DIR!;
    if (!entityDir.endsWith("/")) {
      entityDir = `${entityDir}/`;
    }
    const objectEntityPath = `${entityDir}${entityId}`;
    const { bucketName, objectName } = this.parseObjectPath(objectEntityPath);
    const bucket = this.client.bucket(bucketName);
    const objectFile = bucket.file(objectName);
    const [exists] = await objectFile.exists();
    if (!exists) {
      throw new Error("Object not found");
    }
    return objectFile;
  }

  private normalizeObjectEntityPath(rawPath: string): string {
    if (!rawPath.startsWith("https://storage.googleapis.com/")) {
      return rawPath;
    }

    const url = new URL(rawPath);
    const rawObjectPath = url.pathname;

    let objectEntityDir = process.env.PRIVATE_OBJECT_DIR!;
    if (!objectEntityDir.endsWith("/")) {
      objectEntityDir = `${objectEntityDir}/`;
    }

    if (!rawObjectPath.startsWith(objectEntityDir)) {
      return rawObjectPath;
    }

    const entityId = rawObjectPath.slice(objectEntityDir.length);
    return `/objects/${entityId}`;
  }
}
