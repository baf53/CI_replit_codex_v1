# Overview

This is a community development platform landing page for Collective Impact, designed to empower grassroots community leaders with tools for funding strategy, compliance management, and community development planning. The platform focuses on affordable housing initiatives and neighborhood revitalization projects while maintaining community autonomy.

The application is built as a modern full-stack web application with a React-based frontend and Express.js backend, featuring a comprehensive landing page with interactive components, testimonials, and a detailed walkthrough of the platform's capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state and data fetching
- **Styling**: Tailwind CSS with a custom design system based on community-focused aesthetics
- **Component Library**: Radix UI primitives with shadcn/ui component system for consistent, accessible UI components
- **Design System**: Custom color palette featuring teal/green tones to convey trust and community focus

## Backend Architecture  
- **Runtime**: Node.js with Express.js for the web server
- **Language**: TypeScript for full-stack type safety
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Session Management**: Connect-pg-simple for PostgreSQL-based session storage
- **Development**: Hot module replacement with Vite integration for seamless development experience

## Component Structure
- **Landing Page Components**: Modular sections including hero, features, testimonials, interactive walkthrough, and CTA sections
- **UI Components**: Comprehensive component library including navigation, cards, buttons, forms, and interactive elements
- **Design Guidelines**: Established design principles focusing on trusted partner aesthetic and community-centered messaging

## Data Management
- **Schema Definition**: Centralized database schema using Drizzle ORM with Zod validation
- **Query Management**: TanStack Query for efficient data fetching, caching, and synchronization
- **Form Handling**: React Hook Form integration for robust form validation and submission

## Build and Deployment
- **Development**: Concurrent frontend and backend development with hot reloading
- **Production Build**: Optimized Vite build process with ESBuild for server bundling
- **Asset Management**: Integrated asset handling with proper imports and optimization

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL database for scalable data storage
- **Connection**: WebSocket-based connection pooling for optimal performance

## UI and Design
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Inter and Rubik fonts for clean, readable typography
- **Tailwind CSS**: Utility-first CSS framework with custom configuration

## Development Tools
- **Replit Integration**: Development environment integration with error overlays and dev tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer for cross-browser compatibility

## Assets and Media
- **Figma Assets**: Integrated design assets and community imagery
- **Stock Photography**: Professional community development imagery for authentic representation

## Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Hookform Resolvers**: Integration layer for form validation
- **Zod**: Schema validation for type-safe data handling