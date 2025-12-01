# DJ Party Planner

## Overview

DJ Party Planner is a comprehensive SaaS platform designed for professional DJ businesses to manage events, clients, leads, and music requests. The application serves three distinct user types: administrators (DJs/business owners), clients (event hosts), and guests (event attendees). It streamlines the entire event lifecycle from lead generation through contract signing, event planning, and music request management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component Library**
- shadcn/ui components built on Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for type-safe component variants
- Design system inspired by Linear, Notion, and Stripe Dashboard

**State Management & Data Fetching**
- TanStack Query (React Query) v5 for server state management, caching, and synchronization
- Custom query client with configurable 401 handling (return null or throw based on context)
- No global client-side state management (relies on server state and React local state)

**Design System**
- Typography: Inter for UI/body, Outfit for display/headlines
- Mobile-first responsive design critical for on-site DJ usage
- Custom CSS variables for theming with light/dark mode support
- Elevation system using subtle shadows and backgrounds
- Spacing based on Tailwind's scale (2, 4, 6, 8, 12, 16)

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routes
- Dual entry points: `index-dev.ts` (Vite middleware integration) and `index-prod.ts` (static file serving)
- Session-based authentication using express-session with PostgreSQL session store

**Database Layer**
- Drizzle ORM for type-safe database queries and schema management
- Neon serverless PostgreSQL with WebSocket support for connection pooling
- Schema-first approach with Drizzle-Zod for runtime validation
- Database migrations stored in `/migrations` directory

**API Architecture**
- RESTful API design with role-based authorization middleware
- Three authorization levels: admin, staff, client
- Route protection using `isAuthenticated`, `requireAdmin`, and `requireClient` middleware
- Custom error handling with structured responses

**Data Models**
Core entities include:
- Users (with role-based permissions: admin, staff, client)
- Events (with group IDs for guest access)
- Leads (sales pipeline tracking)
- Packages (pricing tiers by event type)
- Music Requests (with Spotify integration considerations)
- Contracts (with digital signature support)
- Invoices (with Stripe customer/subscription references)
- Timeline Templates (for event planning)

### Authentication & Authorization

**Authentication Provider**
- Replit Auth via OpenID Connect (OIDC)
- Passport.js strategy for OIDC integration
- Session-based auth with PostgreSQL session store (connect-pg-simple)
- Automatic user creation/update on authentication

**Role-Based Access Control**
- Three roles: admin (DJ/business owner), staff, client (event host)
- First user promotion via `/api/admin/promote` endpoint
- Role-specific route protection and UI rendering
- Guest access via shareable group IDs (no authentication required)

### File Organization

**Monorepo Structure**
- `/client` - React frontend application
  - `/src/components` - Reusable UI components
  - `/src/pages` - Route-based page components
  - `/src/hooks` - Custom React hooks
  - `/src/lib` - Utility functions and query client setup
- `/server` - Express backend
  - `routes.ts` - API endpoint definitions
  - `storage.ts` - Database abstraction layer
  - `replitAuth.ts` - Authentication configuration
- `/shared` - Code shared between frontend and backend
  - `schema.ts` - Drizzle database schema and Zod validators

**Path Aliases**
- `@/` maps to `client/src/`
- `@shared/` maps to `shared/`
- `@assets/` maps to `attached_assets/`

### Build & Deployment

**Development Mode**
- Vite dev server with middleware mode for seamless backend integration
- Hot module replacement for instant feedback
- TypeScript type checking via `npm run check`

**Production Build**
- Frontend: Vite builds to `/dist/public`
- Backend: esbuild bundles server to `/dist/index.js`
- Static file serving from compiled frontend build
- Database schema deployment via `npm run db:push`

## External Dependencies

### Database
- **Neon Serverless PostgreSQL**: Cloud-native PostgreSQL with WebSocket support for connection pooling
- Environment variable: `DATABASE_URL` required

### Authentication
- **Replit Auth**: OpenID Connect provider for user authentication
- Environment variables: `ISSUER_URL`, `REPL_ID`, `SESSION_SECRET`
- Session storage in PostgreSQL via connect-pg-simple

### Payment Processing (Partial Integration)
- **Stripe**: References in schema for customer and subscription IDs
- Fields: `stripeCustomerId`, `stripeSubscriptionId` in users table
- Full implementation appears incomplete

### Music Integration (Planned)
- Music requests system designed to support Spotify integration
- Schema includes music request tracking
- Implementation details not present in current codebase

### UI Component Libraries
- **Radix UI**: Accessible component primitives for dialogs, dropdowns, popovers, tooltips, etc.
- **Recharts**: Chart visualization library for dashboard analytics
- **React Hook Form**: Form state management with Zod resolver for validation
- **date-fns**: Date manipulation and formatting utilities

### Development Tools
- **Replit-specific plugins**: Cartographer (dev mode), error overlay, dev banner
- **TypeScript**: Strict type checking across the entire codebase
- **ESLint/Prettier**: Code quality and formatting (configs not shown but likely present)