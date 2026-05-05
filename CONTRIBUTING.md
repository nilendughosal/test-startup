# Contributing

## Code Standards

- **Language:** TypeScript for type safety
- **Formatting:** Prettier (enforced on commit)
- **Linting:** ESLint with TypeScript support
- **Testing:** Write tests for all features

## Development Setup

1. `npm install` - Install all dependencies
2. `npm run dev` - Start development servers
3. Make changes
4. `npm run format` - Auto-format code
5. `npm run lint` - Check for issues
6. `npm run test` - Run tests

## Branching Strategy

- `main` - Production code (protected branch)
- `develop` - Integration branch
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches
- `hotfix/*` - Production hotfixes

## Pull Request Process

1. Create branch from `develop`
2. Make your changes
3. Run `npm run test && npm run lint && npm run format`
4. Create PR with clear description
5. Require 1 code review approval
6. Squash and merge to develop

## Commit Messages

Format: `type(scope): message`

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `test:` - Tests
- `refactor:` - Code restructuring

Example: `feat(auth): add OAuth login endpoint`
