# Echo Studios - Podcast Studio Booking Platform

## Overview

Echo Studios is a full-stack web application for a professional podcast recording studio and content agency based in Boca Raton, FL. The platform allows customers to browse studio packages, calculate pricing with add-ons, and submit booking requests. It features a modern dark-themed UI with video backgrounds, animated components, and a multi-step booking flow.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (New York style) with Radix UI primitives
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Form Handling**: React Hook Form with Zod validation

The frontend follows a component-based architecture with:
- Pages in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/`
- Feature components in `client/src/components/`
- Custom hooks in `client/src/hooks/`

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **Build Tool**: Vite for development, esbuild for production bundling

The server handles:
- Static file serving for production builds
- REST API endpoints for bookings and price calculations
- Vite dev server middleware in development mode

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` with Zod integration via drizzle-zod
- **Migrations**: Managed via drizzle-kit with `db:push` command

Database tables:
- `users`: Basic user authentication (id, username, password)
- `bookings`: Studio booking requests with package details, contact info, and pricing

### API Structure
- `POST /api/calculate-price`: Calculates total price based on package, sessions, and add-ons
- `POST /api/bookings`: Creates new booking requests with validation
- `GET /api/bookings`: Retrieves all bookings (admin)
- `GET /api/bookings/:id`: Retrieves specific booking

## External Dependencies

### Database
- PostgreSQL database (connection via `DATABASE_URL` environment variable)
- Uses `connect-pg-simple` for session storage capability

### Third-Party Services
- Google Fonts (Inter, Montserrat, Space Grotesk font families)
- No external authentication providers currently configured

### Key NPM Packages
- `@tanstack/react-query`: Server state management
- `drizzle-orm` / `drizzle-kit`: Database ORM and migrations
- `framer-motion`: Animation library
- `zod`: Runtime type validation
- `react-hook-form`: Form state management
- Full shadcn/ui component suite with Radix UI primitives

### Replit-Specific Integrations
- `@replit/vite-plugin-runtime-error-modal`: Error overlay in development
- `@replit/vite-plugin-cartographer`: Development tooling
- `@replit/vite-plugin-dev-banner`: Development environment indicator
- Custom `vite-plugin-meta-images`: Auto-updates OpenGraph meta tags for Replit deployments