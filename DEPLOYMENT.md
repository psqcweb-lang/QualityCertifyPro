# Deployment Guide

This application uses straightforward local username/password authentication and can be deployed on any hosting platform.

## Architecture Overview

**Authentication**: Local session-based authentication with username/password (default: admin/admin123)

**Storage**: File uploads via Object Storage (Replit or S3-compatible)

**Database**: PostgreSQL for data persistence and session storage

## Storage Selection

Storage provider is automatically detected based on environment variables:

**Storage**:
- Replit Object Storage - Auto-detected when `PUBLIC_OBJECT_SEARCH_PATHS` is present
- S3-compatible - Auto-detected when `S3_BUCKET` is present
- **Required**: Must configure either Replit or S3 storage - application will fail to start without storage configuration

You can also explicitly set the storage provider:

```bash
# Explicitly set storage provider (optional - auto-detection usually works)
STORAGE_PROVIDER=replit|s3
```

**Note**: For portable deployments outside Replit, S3-compatible storage is required. Set `S3_BUCKET` and related credentials.

## Deployment Options

### Option 1: Replit (Native Platform)

**Best for**: Quick deployment, prototyping, integrated development

The application is pre-configured to work on Replit with minimal configuration:

1. Authentication: Local username/password (default admin/admin123)
2. Storage: Replit Object Storage
3. Database: Replit PostgreSQL

**Required Environment Variables**:
```bash
# Auto-provided by Replit
PUBLIC_OBJECT_SEARCH_PATHS=/bucket-name/public
PRIVATE_OBJECT_DIR=/bucket-name/.private
DEFAULT_OBJECT_STORAGE_BUCKET_ID=bucket-id
DATABASE_URL=postgresql://...
SESSION_SECRET=your-session-secret
```

**Steps**:
1. Fork or import this repository
2. Replit automatically provisions database and object storage
3. Run the admin user creation script: `npm run create-admin`
4. Click "Run" and log in with admin/admin123

---

### Option 2: Vercel

**Best for**: Serverless deployments, edge computing, automatic scaling

**Authentication**: Local username/password authentication with bcrypt-hashed passwords
**Storage**: AWS S3 or compatible service (DigitalOcean Spaces, Wasabi, etc.) - **Required**
**Database**: Neon, Supabase, or any PostgreSQL provider

**Important Notes**: 
- For portable deployments (non-Replit), you must configure S3-compatible storage
- Change the default admin password immediately after deployment

**Required Environment Variables**:
```bash
# Database
DATABASE_URL=postgresql://user:password@host:5432/database

# Session
SESSION_SECRET=your-random-secret-key-min-32-chars

# Storage (S3)
STORAGE_PROVIDER=s3
S3_BUCKET=your-bucket-name
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=your-access-key
S3_SECRET_ACCESS_KEY=your-secret-key
```

**Steps**:
1. Create a Vercel project
2. Connect your GitHub repository
3. Add environment variables in Vercel dashboard
4. Deploy!

**vercel.json**:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server/index.ts",
      "use": "@vercel/node"
    },
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "dist/public" }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server/index.ts"
    },
    {
      "src": "/(.*)",
      "dest": "dist/public/$1"
    }
  ]
}
```

---

### Option 3: AWS (Elastic Beanstalk or ECS)

**Best for**: Enterprise deployments, full control, AWS ecosystem integration

**Authentication**: Local auth or integrate with AWS Cognito
**Storage**: AWS S3
**Database**: AWS RDS PostgreSQL

**Required Environment Variables**:
```bash
# Database
DATABASE_URL=postgresql://user:password@your-rds.amazonaws.com:5432/database

# Session
SESSION_SECRET=your-random-secret-key-min-32-chars
NODE_ENV=production

# Storage (S3)
STORAGE_PROVIDER=s3
S3_BUCKET=your-bucket-name
S3_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
```

**Steps for Elastic Beanstalk**:
1. Install AWS CLI and EB CLI
2. Initialize: `eb init`
3. Create environment: `eb create production`
4. Set environment variables: `eb setenv DATABASE_URL=... S3_BUCKET=...`
5. Deploy: `eb deploy`

---

### Option 4: DigitalOcean App Platform

**Best for**: Simple deployments, predictable pricing

**Authentication**: Local auth
**Storage**: DigitalOcean Spaces (S3-compatible)
**Database**: DigitalOcean Managed PostgreSQL

**Required Environment Variables**:
```bash
# Database
DATABASE_URL=postgresql://user:password@db-host:25060/database

# Session
SESSION_SECRET=your-random-secret-key-min-32-chars
NODE_ENV=production

# Storage (DigitalOcean Spaces)
STORAGE_PROVIDER=s3
S3_BUCKET=your-space-name
S3_REGION=nyc3
S3_ENDPOINT=https://nyc3.digitaloceanspaces.com
S3_ACCESS_KEY_ID=your-spaces-key
S3_SECRET_ACCESS_KEY=your-spaces-secret
```

**Steps**:
1. Create a new app in DigitalOcean App Platform
2. Connect your GitHub repository
3. Add environment variables
4. Deploy!

---

### Option 5: Heroku

**Best for**: Simple deployments, managed infrastructure

**Authentication**: Local auth
**Storage**: AWS S3 or Cloudinary
**Database**: Heroku Postgres

**Required Environment Variables**:
```bash
# Database (auto-provided by Heroku Postgres addon)
DATABASE_URL=postgresql://...

# Session
SESSION_SECRET=your-random-secret-key-min-32-chars

# Storage
STORAGE_PROVIDER=s3
S3_BUCKET=your-bucket-name
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=your-access-key
S3_SECRET_ACCESS_KEY=your-secret-key
```

**Steps**:
1. Install Heroku CLI
2. Create app: `heroku create your-app-name`
3. Add Postgres: `heroku addons:create heroku-postgresql:hobby-dev`
4. Set config vars: `heroku config:set SESSION_SECRET=... S3_BUCKET=...`
5. Deploy: `git push heroku main`

---

## Storage Provider Setup

### AWS S3 Setup

1. Create an S3 bucket in AWS Console
2. Create an IAM user with S3 permissions:
   - `s3:PutObject`
   - `s3:GetObject`
   - `s3:PutObjectAcl`
3. Generate access key and secret key
4. Set environment variables

### DigitalOcean Spaces Setup

1. Create a Space in DigitalOcean Control Panel
2. Generate API keys (Spaces access keys)
3. Set environment variables with S3_ENDPOINT

### MinIO (Self-hosted S3-compatible)

1. Deploy MinIO server
2. Create a bucket
3. Generate access credentials
4. Set S3_ENDPOINT to your MinIO server URL

---

## Database Setup

### Neon (Serverless PostgreSQL)

1. Create account at neon.tech
2. Create a new project and database
3. Copy connection string to DATABASE_URL

### Supabase

1. Create account at supabase.com
2. Create a new project
3. Get connection string from Settings > Database
4. Use connection pooler URL for better performance

### Self-hosted PostgreSQL

Ensure your PostgreSQL server:
- Is accessible from your deployment platform
- Has a database created
- Has connection pooling enabled (recommended)

---

## Building for Production

```bash
# Install dependencies
npm install

# Build the application
npm run build

# Start in production mode
NODE_ENV=production npm start
```

The build process:
1. Compiles TypeScript backend code
2. Bundles frontend with Vite
3. Outputs to `dist/` directory

---

## Environment Variable Reference

### Required for All Deployments

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@host:5432/db` |
| `SESSION_SECRET` | Secret key for sessions (32+ chars) | `your-super-secret-key-here` |

### Authentication

No additional environment variables needed. The application uses local username/password authentication with the default credentials (admin/admin123). Change the password after deployment.

### Storage (Choose One)

#### For Replit Object Storage:
| Variable | Description |
|----------|-------------|
| `PUBLIC_OBJECT_SEARCH_PATHS` | Comma-separated public paths |
| `PRIVATE_OBJECT_DIR` | Private directory path |
| `DEFAULT_OBJECT_STORAGE_BUCKET_ID` | Bucket ID |

#### For S3-Compatible Storage:
| Variable | Description | Example |
|----------|-------------|---------|
| `S3_BUCKET` | Bucket name | `my-app-uploads` |
| `S3_REGION` | AWS region | `us-east-1` |
| `S3_ACCESS_KEY_ID` | Access key | `AKIAIOSFODNN7EXAMPLE` |
| `S3_SECRET_ACCESS_KEY` | Secret key | `wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY` |
| `S3_ENDPOINT` | Custom endpoint (optional) | `https://nyc3.digitaloceanspaces.com` |

### Optional

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `5000` |
| `STORAGE_PROVIDER` | Force specific storage provider | Auto-detected |

---

## Local Development with Portable Setup

To test the portable setup locally:

```bash
# Install PostgreSQL locally or use Docker
docker run -d \
  --name postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=myapp \
  -p 5432:5432 \
  postgres:15

# Install MinIO (local S3)
docker run -d \
  --name minio \
  -p 9000:9000 \
  -p 9001:9001 \
  -e MINIO_ROOT_USER=minioadmin \
  -e MINIO_ROOT_PASSWORD=minioadmin \
  minio/minio server /data --console-address ":9001"

# Set environment variables
cat > .env.local << EOF
DATABASE_URL=postgresql://postgres:password@localhost:5432/myapp
SESSION_SECRET=local-development-secret-key-123456
STORAGE_PROVIDER=s3
S3_BUCKET=uploads
S3_ENDPOINT=http://localhost:9000
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=minioadmin
S3_SECRET_ACCESS_KEY=minioadmin
EOF

# Run the application
npm run dev
```

---

## Migration from Replit to Other Platforms

### Exporting Data

1. **Database**: Use `pg_dump` to export your database
   ```bash
   pg_dump $DATABASE_URL > backup.sql
   ```

2. **Object Storage**: Download files from Replit Object Storage
   - Use the Object Storage pane in Replit
   - Or use gsutil if direct access is available

### Importing to New Platform

1. **Database**: Import to your new PostgreSQL instance
   ```bash
   psql $NEW_DATABASE_URL < backup.sql
   ```

2. **Storage**: Upload files to your S3 bucket
   ```bash
   aws s3 sync ./downloads s3://your-bucket/uploads/
   ```

---

## Troubleshooting

### "Provider not found" errors
- Check that required environment variables are set
- Verify STORAGE_PROVIDER value is correct (replit or s3)

### Database connection issues
- Ensure DATABASE_URL format is correct
- Check firewall rules and IP whitelist
- Verify SSL requirements (add `?sslmode=require` if needed)

### File upload failures
- Verify S3 credentials and permissions
- Check bucket name and region
- Ensure CORS is configured on your bucket

### Session issues
- Ensure SESSION_SECRET is set and at least 32 characters
- Check that sessions table exists in database
- Verify cookie settings match your deployment environment

---

## Support

For deployment-specific questions:
- Check the platform's documentation
- Review provider implementation in `server/providers/`
- Open an issue on GitHub

