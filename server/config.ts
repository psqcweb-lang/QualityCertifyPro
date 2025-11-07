export interface AppConfig {
  auth: {
    provider: 'replit' | 'local' | 'authjs';
    replitIssuerUrl?: string;
    replId?: string;
    authSecret?: string;
    googleClientId?: string;
    googleClientSecret?: string;
    githubClientId?: string;
    githubClientSecret?: string;
  };
  
  storage: {
    provider: 'replit' | 's3' | 'local';
    publicSearchPaths?: string;
    privateDir?: string;
    s3Bucket?: string;
    s3Region?: string;
    s3AccessKeyId?: string;
    s3SecretAccessKey?: string;
    s3Endpoint?: string;
  };
  
  session: {
    secret: string;
    secureCookie: boolean;
    trustProxy: boolean;
  };
  
  server: {
    port: number;
    nodeEnv: string;
  };
}

function detectAuthProvider(): AppConfig['auth']['provider'] {
  if (process.env.REPL_ID && process.env.ISSUER_URL) {
    return 'replit';
  }
  
  if (process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET) {
    return 'authjs';
  }
  
  return 'local';
}

function detectStorageProvider(): AppConfig['storage']['provider'] {
  if (process.env.PUBLIC_OBJECT_SEARCH_PATHS && process.env.DEFAULT_OBJECT_STORAGE_BUCKET_ID) {
    return 'replit';
  }
  
  if (process.env.S3_BUCKET || process.env.AWS_S3_BUCKET) {
    return 's3';
  }
  
  throw new Error(
    'Storage provider not configured. Set S3_BUCKET for S3-compatible storage, ' +
    'or PUBLIC_OBJECT_SEARCH_PATHS for Replit Object Storage.'
  );
}

export function getConfig(): AppConfig {
  const isProduction = process.env.NODE_ENV === 'production';
  const sessionSecret = process.env.SESSION_SECRET || 'change-this-secret-in-production';
  
  if (isProduction && sessionSecret === 'change-this-secret-in-production') {
    throw new Error(
      'SESSION_SECRET must be set in production. Generate a secure random key with: openssl rand -base64 32'
    );
  }
  
  const authProvider = (process.env.AUTH_PROVIDER as AppConfig['auth']['provider']) || detectAuthProvider();
  const storageProvider = (process.env.STORAGE_PROVIDER as AppConfig['storage']['provider']) || detectStorageProvider();
  
  console.log('[CONFIG] Auth provider:', authProvider);
  console.log('[CONFIG] Storage provider:', storageProvider);
  
  return {
    auth: {
      provider: authProvider,
      replitIssuerUrl: process.env.ISSUER_URL,
      replId: process.env.REPL_ID,
      authSecret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
      googleClientId: process.env.GOOGLE_CLIENT_ID,
      googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
      githubClientId: process.env.GITHUB_CLIENT_ID,
      githubClientSecret: process.env.GITHUB_CLIENT_SECRET,
    },
    
    storage: {
      provider: storageProvider,
      publicSearchPaths: process.env.PUBLIC_OBJECT_SEARCH_PATHS,
      privateDir: process.env.PRIVATE_OBJECT_DIR,
      s3Bucket: process.env.S3_BUCKET || process.env.AWS_S3_BUCKET,
      s3Region: process.env.S3_REGION || process.env.AWS_REGION || 'us-east-1',
      s3AccessKeyId: process.env.S3_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID,
      s3SecretAccessKey: process.env.S3_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY,
      s3Endpoint: process.env.S3_ENDPOINT,
    },
    
    session: {
      secret: sessionSecret,
      secureCookie: isProduction,
      trustProxy: isProduction,
    },
    
    server: {
      port: parseInt(process.env.PORT || '5000', 10),
      nodeEnv: process.env.NODE_ENV || 'development',
    },
  };
}

export const config = getConfig();
