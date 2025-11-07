# Quick Deployment Guide

## What's Included

This archive contains everything you need to deploy the PS Quality Certifications website on any hosting platform.

## Prerequisites

Before deploying, you'll need:

1. **PostgreSQL Database** (Neon, Supabase, AWS RDS, or any PostgreSQL provider)
2. **Object Storage** (AWS S3, DigitalOcean Spaces, MinIO, or similar)
3. **Node.js 18+** on your hosting platform

## Quick Start

### 1. Extract the Archive

```bash
tar -xzf ps-quality-certifications.tar.gz
cd ps-quality-certifications
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Environment Variables

Create a `.env` file:

```bash
# Database (Required)
DATABASE_URL=postgresql://user:password@host:5432/database

# Session Secret (Required - generate a random key)
SESSION_SECRET=your-random-secret-key-min-32-chars

# Object Storage - Choose ONE:

# Option A: AWS S3 or compatible
STORAGE_PROVIDER=s3
S3_BUCKET=your-bucket-name
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=your-access-key
S3_SECRET_ACCESS_KEY=your-secret-key
# S3_ENDPOINT=https://nyc3.digitaloceanspaces.com  # Optional for S3-compatible services

# Option B: Replit Object Storage (only if deploying on Replit)
# PUBLIC_OBJECT_SEARCH_PATHS=/bucket-name/public
# PRIVATE_OBJECT_DIR=/bucket-name/.private
# DEFAULT_OBJECT_STORAGE_BUCKET_ID=bucket-id
```

### 4. Create Admin User

```bash
npm run create-admin
```

Or manually insert into database:

```sql
INSERT INTO users (id, username, password)
VALUES (
  gen_random_uuid(),
  'admin',
  '$2b$10$YourBcryptHashedPasswordHere'
);
```

To generate a bcrypt hash:
```bash
node -e "const bcrypt = require('bcrypt'); bcrypt.hash('your-password', 10).then(console.log)"
```

### 5. Build for Production

```bash
npm run build
```

### 6. Start the Application

```bash
NODE_ENV=production npm start
```

The app will run on port 5000 by default.

## Platform-Specific Deployment

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Add environment variables in Vercel dashboard
4. Deploy: `vercel --prod`

### AWS EC2 / DigitalOcean Droplet

1. Upload files to server
2. Install Node.js and PostgreSQL
3. Set environment variables
4. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start npm --name "ps-quality" -- start
   pm2 save
   pm2 startup
   ```

### Heroku

1. Create Heroku app: `heroku create`
2. Add PostgreSQL: `heroku addons:create heroku-postgresql`
3. Set environment variables: `heroku config:set SESSION_SECRET=...`
4. Deploy: `git push heroku main`

### Docker

A Dockerfile is not included, but you can create one:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

## Default Credentials

**IMPORTANT**: The default admin credentials are:
- Username: `admin`
- Password: `admin123`

**Change this password immediately after first login!**

## Troubleshooting

### Database Connection Issues
- Verify DATABASE_URL format is correct
- Check firewall rules allow connections
- Add `?sslmode=require` if SSL is required

### Storage Provider Errors
- Ensure S3_BUCKET and credentials are set correctly
- Verify bucket permissions allow uploads
- Check S3_REGION matches your bucket location

### Application Won't Start
- Verify all required environment variables are set
- Check logs for specific error messages
- Ensure PostgreSQL database is accessible

## Security Checklist

Before going live:

- [ ] Change default admin password
- [ ] Set strong SESSION_SECRET (32+ random characters)
- [ ] Configure CORS if needed
- [ ] Set up SSL/TLS certificate
- [ ] Review database security settings
- [ ] Configure object storage bucket policies

## Support

For detailed deployment instructions, see:
- `DEPLOYMENT.md` - Platform-specific guides
- `AUTHENTICATION.md` - Authentication setup
- `replit.md` - Technical architecture

## What's Next?

After deployment:
1. Log in at `/login` with admin/admin123
2. Change the admin password
3. Start managing carousel slides at `/admin/carousel`
4. Add blog posts and gallery images
5. Customize content as needed

Good luck with your deployment! 🚀
