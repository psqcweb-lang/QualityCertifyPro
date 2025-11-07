# PS Quality Certifications Website

## Overview

PS Quality Certifications is a professional quality management and ISO certification services website. The application features a public-facing marketing site with a dynamic hero carousel, showcasing services, blog content, and gallery images, alongside an admin panel for complete content management. Built with a modern React frontend and Express backend, the site emphasizes trust, professionalism, and content clarity while maintaining dual-mode design—polished public pages and streamlined admin functionality.

**Simple & Portable**: The application uses straightforward local authentication (username/password) and can be deployed on any hosting platform (Vercel, AWS, DigitalOcean, Heroku, etc.). The authentication system is simplified with no platform-specific dependencies.

## Recent Changes (November 2025)

### Services Management System (Latest)
- Database schema for services with categories (iso-certification, accreditation, consulting)
- Complete CRUD operations in admin panel (/admin/services)
- Public services page displaying active services grouped by category (/services)
- Sample data includes 6 services across ISO Certifications and Accreditation Advisory
- Navigation updated with Services link in main menu
- Simplified header removing services dropdown (services now accessible via main nav)

### Two-Layer Header Design
- Implemented two-layer header structure similar to reference website
- Top bar with contact information (phone, email) and social media links (Facebook, LinkedIn)
- Main navigation bar with logo, navigation links, and Services link
- Fully responsive design with mobile-optimized menu
- Sticky header that remains visible during scrolling

### Authentication Simplification
- Simplified to **local authentication only** with username/password
- Removed Replit Auth provider and all platform-specific detection logic
- Hard-wired LocalAuthProvider for straightforward deployment anywhere
- Kept AuthProvider interface for future extensibility if needed
- Database-backed user storage with bcrypt password hashing
- Default admin credentials: username=admin, password=admin123

### Authentication & Security
- Local session-based authentication with Passport.js
- Protected all admin routes with authentication middleware
- Session management using PostgreSQL-backed storage with auto-table creation
- Secure post-login redirect with comprehensive path sanitization to prevent open redirect attacks
- Login/logout functionality with proper session cleanup
- Environment-conditional security settings (cookie security, trust proxy)
- Bcrypt password hashing (10 rounds) for secure credential storage

### Image Upload & Object Storage
- Integrated Replit Object Storage for cloud-based image management
- Replaced URL input with file upload interface using Uppy file uploader
- Presigned URL generation for secure, direct-to-cloud uploads
- ACL-based access control with public read permissions for carousel images
- Path normalization API endpoint for reliable image references
- ObjectUploader component with drag-and-drop support

### Hero Carousel Feature
- Converted static hero section into a dynamic auto-playing carousel
- Admin interface for managing multiple hero slides (create, edit, delete, reorder)
- Carousel supports multiple background images with custom titles and subtitles
- Auto-play functionality with 5-second intervals
- Navigation controls (previous/next buttons and dot indicators)
- Active/inactive slide toggle for controlling visibility
- Database-backed storage with PostgreSQL integration

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool

**UI Component System**: shadcn/ui components built on Radix UI primitives, providing accessible and composable interface elements with consistent styling. Includes dropdown menus for navigation with hierarchical service listings

**Styling Approach**: 
- Tailwind CSS for utility-first styling with custom design tokens
- CSS variables for theming (light/dark mode support)
- Custom color system with HSL values for consistent brand colors
- Typography using Inter font from Google Fonts
- Responsive design with mobile-first breakpoints

**State Management**:
- React Query (@tanstack/react-query) for server state management and API data fetching
- Local component state with React hooks
- Context API for theme management (light/dark mode toggle)

**Routing**: 
- Wouter for lightweight client-side routing
- Separate route groups for public pages and admin panel
- Layout components for consistent page structure
- Login page with form for portable authentication
- Protected admin routes with authentication guards

**Key Design Patterns**:
- Component composition using Radix UI Slot pattern
- Custom hooks for reusable logic (use-toast, use-mobile)
- Separation of concerns with dedicated page and component directories
- Example components for development reference

### Backend Architecture

**Runtime**: Node.js with Express.js framework

**Language**: TypeScript with ESM modules

**API Design**: RESTful endpoints with conventional HTTP methods
- Public endpoints: `/api/carousel-slides` (GET)
- Admin endpoints (authenticated): `/api/admin/carousel-slides` (GET, POST, PUT, DELETE)
- Object Storage endpoints (authenticated): `/api/objects/upload` (POST), `/api/carousel-images` (POST)
- Authentication endpoints: 
  - `/api/login` (POST with username/password credentials)
  - `/api/logout` (POST to destroy session)
  - `/api/user` (GET for authentication status)

**Development Setup**:
- Vite middleware in development for HMR and fast refresh
- Custom logging middleware for API request tracking
- Static file serving for production builds

**Data Validation**: Zod schemas for runtime type validation integrated with Drizzle ORM

**Authentication Architecture**:
- LocalAuthProvider: Simple session-based authentication with username/password
- Passport.js with Local Strategy for credential validation
- AuthProvider interface retained for potential future extensions
- Direct instantiation (no runtime provider selection complexity)

**Storage Providers**:
- ReplitStorageProvider: Integration with Replit Object Storage
- S3StorageProvider: AWS S3 and compatible services (MinIO, DigitalOcean Spaces)
- Presigned URLs for secure direct uploads

**Authentication & Security**:
- Passport.js for authentication middleware
- PostgreSQL-backed session storage with auto-table creation
- Authentication middleware protecting all admin routes
- Comprehensive returnTo path sanitization preventing open redirect attacks
- Session secret validation preventing weak defaults in production
- Environment-conditional security (development vs production)

**Storage Architecture**:
- PostgreSQL database for persistent data storage
- Interface-based storage abstraction (IStorage)
- Database storage implementation with Drizzle ORM
- Replit Object Storage integration for file uploads
- Presigned URLs for secure direct-to-cloud uploads

**Build Process**:
- Vite for frontend bundling
- esbuild for backend bundling with platform-specific optimizations
- Separate build outputs (dist/public for frontend, dist for backend)

### Data Storage

**ORM**: Drizzle ORM configured for PostgreSQL with Neon serverless driver

**Database Schema**:
- `users` table: Authentication with username/password (UUID primary keys)
- `carousel_slides` table: Homepage hero carousel management with ordering, active status, and rich content fields

**Schema Features**:
- Generated UUIDs for primary keys using PostgreSQL's gen_random_uuid()
- Type-safe schema definitions with drizzle-zod integration
- Separate insert and select type inference for type safety

**Migration Strategy**: Drizzle Kit for schema migrations with push-based deployment

**Connection Management**:
- Neon serverless connection pooling with WebSocket support
- Environment-based configuration (DATABASE_URL)
- Connection pooling for production performance

### External Dependencies

**UI Component Library**: 
- Radix UI primitives for accessible, unstyled components
- shadcn/ui configuration for pre-styled components
- Component variants using class-variance-authority

**Image Assets**: 
- Replit Object Storage for cloud-based image hosting
- Uppy (@uppy/core, @uppy/dashboard, @uppy/react, @uppy/aws-s3) for file uploads
- Presigned URL workflow for secure uploads
- ACL-based access control for public/private images
- Unsplash for stock photography (service illustrations)
- Local asset management under attached_assets directory

**Form Management**:
- React Hook Form for form state and validation
- @hookform/resolvers for Zod schema integration
- Type-safe form handling with TypeScript

**Development Tools**:
- Replit-specific plugins for development experience (runtime error overlay, cartographer, dev banner)
- PostCSS with Tailwind and Autoprefixer for CSS processing
- TypeScript strict mode for compile-time safety

**Carousel/Animation**:
- Embla Carousel for touch-friendly carousels with autoplay support
- Smooth animations using Tailwind transition utilities

**Icons**: 
- Lucide React for consistent iconography
- React Icons for social media icons

**Date Handling**: date-fns for date formatting and manipulation

**Authentication & Session**:
- Passport.js with passport-local strategy for username/password auth
- connect-pg-simple for PostgreSQL session storage
- Bcrypt for password hashing
- Session-based authentication with secure cookies