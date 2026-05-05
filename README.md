# Company Monorepo

A monorepo containing the company's frontend (Next.js) and backend (Express) applications, with shared utilities.

## Structure

```
.
├── apps/
│   ├── frontend/     # Next.js application
│   └── backend/      # Express.js API server
├── packages/
│   └── shared/       # Shared utilities and types
└── package.json      # Root workspace configuration
```

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev       # Start all apps in dev mode
npm run build     # Build all apps
npm run test      # Run tests
npm run lint      # Lint all code
npm run format    # Format code with Prettier
```

### Workspace Scripts

- **All apps:** `npm run [script]` (runs in all apps)
- **Specific app:** `cd apps/[app-name] && npm run [script]`

## Technology Stack

- **Frontend:** Next.js 14, React 18, TypeScript
- **Backend:** Express.js, TypeScript
- **Build Tool:** Turbo for monorepo task orchestration
- **Code Quality:** ESLint, Prettier
- **Testing:** Jest (backend), React Testing Library (frontend)

## Architecture

### Frontend (`apps/frontend`)
- Next.js 14 with TypeScript
- API routes for backend communication
- Client-side state management
- Authentication/authorization

### Backend (`apps/backend`)
- Express.js server
- RESTful API endpoints
- Database integration
- Authentication middleware

### Shared (`packages/shared`)
- Type definitions shared between frontend and backend
- Utility functions
- Constants and configurations

## Development Workflow

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes in frontend, backend, or both
3. Run tests and lint: `npm run test && npm run lint`
4. Format code: `npm run format`
5. Commit with descriptive message
6. Create PR for code review

## CI/CD

GitHub Actions workflows run on every push and PR:
- Linting
- Type checking
- Unit tests
- Build verification

## Deployment

See deployment documentation in each app's README.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md)
