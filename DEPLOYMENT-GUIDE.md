# PS Quality Certifications - Deployment Guide

This guide provides step-by-step instructions for deploying the PS Quality Certifications website to any hosting platform.

## 📦 Package Contents

The export package includes:
- Complete source code (frontend & backend)
- Database schema and migrations
- All configuration files
- Sample data seeding scripts
- Documentation

## 🚀 Quick Deployment Steps

### 1. Extract the Package

```bash
tar -xzf ps-quality-certifications-export.tar.gz
cd workspace
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@host:port/database

# Session Secret (generate a random string)
SESSION_SECRET=your-random-secret-key-here

# Node Environment
NODE_ENV=production

# Optional: Object Storage (if using cloud storage)
# DEFAULT_OBJECT_STORAGE_BUCKET_ID=your-bucket-id
# PUBLIC_OBJECT_SEARCH_PATHS=public/
# PRIVATE_OBJECT_DIR=.private/
```

**Important:** Always use a strong, random SESSION_SECRET in production!

Generate a secure secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Set Up Database

The application uses PostgreSQL. Ensure you have a PostgreSQL database ready.

#### Push Database Schema

```bash
npm run db:push
```

#### Seed Sample Data (Optional)

```bash
# Create admin user
tsx scripts/create-admin-user.ts

# Seed services
tsx scripts/seed-services.ts
```

### 5. Build the Application

```bash
npm run build
```

This creates:
- `dist/` - Backend build
- `dist/public/` - Frontend build

### 6. Start the Application

For production:
```bash
NODE_ENV=production node dist/index.js
```

The application will run on port 5000 by default.

## 🌐 Platform-Specific Deployment

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Configure:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Add environment variables in Vercel dashboard
4. Connect PostgreSQL database (Vercel Postgres or external)

### AWS (EC2 + RDS)

1. **Set up RDS PostgreSQL database**
2. **Launch EC2 instance** (Ubuntu/Amazon Linux)
3. **SSH into instance and run:**

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Upload and extract application
scp ps-quality-certifications-export.tar.gz ubuntu@your-ec2-ip:~
ssh ubuntu@your-ec2-ip
tar -xzf ps-quality-certifications-export.tar.gz
cd workspace

# Install dependencies and build
npm install
npm run build

# Set up PM2 for process management
sudo npm install -g pm2
pm2 start dist/index.js --name "ps-quality"
pm2 startup
pm2 save
```

4. **Configure nginx as reverse proxy:**

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### DigitalOcean App Platform

1. Create new app from source code
2. Configure:
   - **Build Command:** `npm run build`
   - **Run Command:** `node dist/index.js`
   - **Environment:** Node.js 20
3. Add PostgreSQL database from DigitalOcean
4. Set environment variables
5. Deploy

### Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create your-app-name

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set SESSION_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# Run database migrations
heroku run npm run db:push
heroku run tsx scripts/create-admin-user.ts
heroku run tsx scripts/seed-services.ts
```

### Railway

1. Create new project from GitHub repo or upload code
2. Add PostgreSQL database
3. Set environment variables
4. Deploy automatically

### Render

1. Create new Web Service
2. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `node dist/index.js`
3. Add PostgreSQL database
4. Set environment variables
5. Deploy

## 🔒 Production Security Checklist

- [ ] Change default admin credentials (`admin/admin123`)
- [ ] Use strong, random SESSION_SECRET
- [ ] Enable HTTPS/SSL
- [ ] Configure proper CORS if needed
- [ ] Set up database backups
- [ ] Configure firewall rules
- [ ] Enable rate limiting (optional)
- [ ] Review and update security headers

## 🔑 Default Admin Credentials

**⚠️ IMPORTANT: Change these immediately after deployment!**

- **Username:** admin
- **Password:** admin123

To change admin password after deployment:
1. Log in to admin panel at `/login`
2. Use the database to update the password hash:

```sql
-- First, generate a bcrypt hash of your new password
-- You can use this Node.js command:
-- node -e "console.log(require('bcrypt').hashSync('your-new-password', 10))"

-- Then update the database:
UPDATE users SET password = 'your-bcrypt-hash' WHERE username = 'admin';
```

## 📂 Application Structure

```
workspace/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utility functions
├── server/              # Express backend
│   ├── providers/       # Authentication providers
│   ├── routes.ts        # API routes
│   ├── storage.ts       # Data access layer
│   └── db.ts           # Database connection
├── shared/              # Shared types and schemas
│   └── schema.ts       # Database schema
├── scripts/            # Utility scripts
│   ├── create-admin-user.ts
│   └── seed-services.ts
└── dist/               # Production build (generated)
```

## 🗄️ Database Schema

The application includes the following tables:

- **users** - Admin user authentication
- **carousel_slides** - Homepage hero carousel
- **services** - Services with categories
- **sessions** - Session storage

## 🔧 Configuration

### Port Configuration

By default, the application runs on port 5000. To change:

```env
PORT=3000
```

### Database Connection

The application uses `DATABASE_URL` for connection. Format:

```
postgresql://username:password@host:port/database?sslmode=require
```

### Session Configuration

Sessions are stored in PostgreSQL and configured with:
- Secure cookies in production
- 7-day session lifetime
- Automatic session table creation

## 📱 Features

- ✅ Two-layer header with contact info and navigation
- ✅ Dynamic hero carousel
- ✅ Services management with categories
- ✅ Admin panel with authentication
- ✅ Blog and gallery management
- ✅ Light/dark theme support
- ✅ Responsive design
- ✅ PostgreSQL database
- ✅ Session-based authentication

## 🆘 Troubleshooting

### Database Connection Issues

```bash
# Test database connection
psql $DATABASE_URL -c "SELECT version();"
```

### Port Already in Use

```bash
# Find process using port 5000
lsof -i :5000
# Kill the process
kill -9 <PID>
```

### Build Errors

```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
```

### Session Issues

Ensure:
- SESSION_SECRET is set
- Database sessions table exists (created automatically)
- Cookies are not blocked

## 📞 Support

For technical support:
- Email: spqualitysystems@gmail.com
- Phone: 044 4959 1335

## 📄 License

Proprietary - PS Quality Certifications

---

**Last Updated:** November 2025
**Version:** 2.0.0
