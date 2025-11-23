# Cultural Quest - Educational Quiz Game

## Overview

This is a full-stack web application built as an educational quiz game called "Cultural Quest" that allows players to journey through history and cultures by answering questions across different categories. The application uses a modern tech stack with React frontend, Express backend, and PostgreSQL database with Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom design system using CSS variables
- **UI Components**: Radix UI primitives with custom styled components (shadcn/ui pattern)
- **State Management**: Zustand stores for game state and audio management
- **3D Graphics**: React Three Fiber with Drei helpers for 3D elements
- **Query Management**: TanStack React Query for server state management

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Module System**: ES modules throughout the application
- **Database**: PostgreSQL with Neon Database as the serverless provider
- **ORM**: Drizzle ORM for type-safe database operations
- **Development**: Hot reload with tsx for TypeScript execution

### Key Components

#### Game Logic
- Multi-player quiz game with turn-based gameplay
- Question categories: Ancient Civilizations, Medieval Periods, Modern History, Geography, Traditions
- Difficulty progression system (1-5 levels)
- Score calculation based on difficulty multipliers
- Timer-based questions (30 seconds per question)

#### User Interface
- Responsive design with mobile-first approach
- Game phases: Setup → Playing → Results
- Real-time scoreboard with player rankings
- Audio controls with mute/unmute functionality
- Visual feedback with animations and transitions

#### Data Management
- JSON-based question storage for easy content management
- In-memory storage implementation with interface for future database integration
- Type-safe data models for users, questions, and game state

## Data Flow

1. **Game Setup**: Players enter names and game configuration
2. **Question Flow**: Random question selection based on difficulty progression
3. **Answer Processing**: Timer-based answer submission with scoring
4. **Turn Management**: Automatic progression through players
5. **Results**: Final ranking and statistics display

## External Dependencies

### Core Framework Dependencies
- React ecosystem (React, React DOM)
- Express.js server framework
- TypeScript for type safety

### Database & ORM
- Neon Database (PostgreSQL serverless)
- Drizzle ORM with PostgreSQL dialect
- Drizzle Kit for migrations

### UI & Styling
- Tailwind CSS for utility-first styling
- Radix UI for accessible component primitives
- Lucide React for iconography
- Custom CSS variables for theming

### 3D Graphics & Audio
- React Three Fiber for 3D rendering
- @react-three/drei for 3D utilities
- @react-three/postprocessing for effects
- GLSL shader support via vite-plugin-glsl

### Development Tools
- Vite for build tooling and dev server
- ESBuild for production builds
- PostCSS with Autoprefixer
- Replit-specific error overlay plugin

## Deployment Strategy

### Development Environment
- Vite dev server for frontend with HMR
- Express server with hot reload via tsx
- Environment variable configuration for database connection

### Production Build
1. **Frontend**: Vite builds optimized React bundle to `dist/public`
2. **Backend**: ESBuild bundles Express server to `dist/index.js`
3. **Database**: Drizzle migrations applied via `db:push` command
4. **Static Assets**: Support for 3D models, audio files, and shaders

### Configuration
- TypeScript configuration with path aliases (`@/` for client, `@shared/` for shared code)
- Tailwind configured for client source files
- Drizzle configured for PostgreSQL with environment-based connection
- Vite configured with React, GLSL, and asset support

The application follows a monorepo structure with clear separation between client, server, and shared code, making it easy to maintain and scale while providing a rich, interactive educational gaming experience.