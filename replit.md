# Healthcare Admin Portal - Replit Configuration

## Overview

This is a modern, responsive SaaS healthcare admin portal built as a full-stack TypeScript application. The system provides comprehensive management capabilities for healthcare operations including user management, doctor administration, order processing, pharmacy operations, and insurance handling. The application features a clean, professional interface with sidebar navigation, data tables, modals, and dashboard analytics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with CSS variables for theming support
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Charts**: Recharts for dashboard analytics and data visualization
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js REST API
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon Database via connection string)
- **API Design**: RESTful endpoints with CRUD operations for all entities
- **File Structure**: Monorepo structure with shared schema definitions

### Data Storage Solutions
- **Primary Database**: PostgreSQL with Drizzle ORM migrations
- **Schema Management**: Centralized schema definitions in `/shared/schema.ts`
- **Connection**: Neon Database serverless PostgreSQL via `@neondatabase/serverless`
- **Migration Strategy**: Drizzle Kit for schema migrations with `db:push` command

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (`connect-pg-simple`)
- **User Types**: Internal users with role-based permissions
- **Security**: Password-based authentication with user roles and departments

### External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **UI Components**: Radix UI primitives for accessibility compliance
- **Development Tools**: Replit-specific plugins for development environment
- **Build Tools**: ESBuild for server bundling, Vite for client bundling
- **Styling Framework**: Tailwind CSS with PostCSS processing

### Key Design Patterns
- **Component Structure**: Atomic design with reusable UI components
- **Type Safety**: Full TypeScript coverage with shared types between client/server
- **Data Fetching**: React Query for caching, synchronization, and optimistic updates
- **Error Handling**: Centralized error boundaries and toast notifications
- **Responsive Design**: Mobile-first approach with collapsible sidebar navigation
- **Code Organization**: Feature-based folder structure with shared utilities

### Entity Relationships
- **Users**: Internal users with roles, departments, and status management
- **Healthcare Providers**: Doctors with specialties, availability, and fee structures
- **Customers**: Patient records with insurance and corporate affiliations
- **Orders**: Service requests with items, payments, and status tracking
- **Pharmacy**: Medicine catalog with requests and prescription management
- **Insurance**: Company partnerships with coverage details

The architecture emphasizes type safety, developer experience, and scalability while maintaining a clean separation between frontend presentation and backend business logic.