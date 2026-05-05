# Developer Onboarding Guide

Welcome to the team! This guide will help you get up and running with the company development environment.

## Prerequisites

Before starting, ensure you have:
- Node.js 20.x or later
- npm 9.x or later
- Docker and Docker Compose
- Git
- Your favorite code editor (VS Code recommended)
- GitHub account with repository access

## Step 1: Clone the Repository

```bash
git clone https://github.com/company/monorepo.git
cd monorepo
```

## Step 2: Install Dependencies

```bash
npm install
```

This installs:
- Root dependencies (ESLint, Prettier, TypeScript)
- Backend dependencies (Express, testing frameworks)
- Frontend dependencies (Next.js, React)

## Step 3: Set Up Environment

```bash
# Copy environment template
cp .env.example .env.development

# Update with local database credentials
# Database: localhost:5432
# User: dev
# Password: dev
```

Or run the setup script:
```bash
./scripts/setup-env.sh
```

## Step 4: Start Development Environment

```bash
# Start all services (frontend, backend, database)
docker-compose up

# Or run frontend and backend separately
npm run dev
```

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Database: localhost:5432 (postgres://dev:dev@localhost)

## Development Workflow

### Making Changes

1. **Create a feature branch**
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/your-feature
   ```

2. **Make your changes**
   - Edit code in your editor
   - TypeScript strict mode enforced
   - Pre-commit hooks auto-format and lint

3. **Test locally**
   ```bash
   npm run test              # Run tests
   npm run lint              # Check linting
   npm run format            # Auto-format code
   npm run build             # Build for production
   ```

4. **Commit your work**
   ```bash
   git add .
   git commit -m "feat(module): description of changes"
   ```

5. **Push and create PR**
   ```bash
   git push origin feature/your-feature
   # Create PR on GitHub
   ```

### Code Style

- **Language:** TypeScript (strict mode)
- **Linter:** ESLint
- **Formatter:** Prettier (auto-run on commit)
- **Tests:** Jest with minimum 70% coverage

### Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test -- --coverage

# Run specific test file
npm run test tests/specific.test.ts
```

### Building

```bash
# Build all apps
npm run build

# Build specific app
npm run build --workspace=frontend
npm run build --workspace=backend
```

## Monorepo Structure

```
monorepo/
├── apps/
│   ├── frontend/           # Next.js React application
│   │   ├── src/
│   │   ├── public/
│   │   └── package.json
│   └── backend/            # Express API server
│       ├── src/
│       ├── tests/
│       └── package.json
├── packages/
│   └── shared/             # Shared types and utilities
│       ├── src/
│       └── package.json
├── docs/                   # Documentation
├── .github/                # GitHub Actions CI/CD
├── docker-compose.yml      # Development environment
└── package.json            # Root workspace
```

### Frontend (`apps/frontend`)
- **Tech:** Next.js 14, React 18, TypeScript
- **Dev Server:** `npm run dev` → http://localhost:3000
- **Build:** `npm run build`
- **Tests:** `npm run test`

### Backend (`apps/backend`)
- **Tech:** Express.js, TypeScript
- **Dev Server:** `npm run dev` → http://localhost:3001
- **Build:** `npm run build`
- **Tests:** `npm run test`

### Shared Package (`packages/shared`)
- **Purpose:** Type definitions and utilities
- **Used by:** Frontend and backend
- **Build:** `npm run build`

## Common Tasks

### Starting Fresh Dev Environment

```bash
# Stop and clean up
docker-compose down -v

# Start fresh
docker-compose up
```

### Connecting to Database

```bash
# From CLI
docker-compose exec postgres psql -U dev -d company_dev

# From IDE/Client
Host: localhost
Port: 5432
User: dev
Password: dev
Database: company_dev
```

### Debugging Backend

```bash
# Add debugger statement in code
debugger;

# Run with Node inspector
node --inspect-brk dist/index.js

# Use VS Code debug configuration
# See .vscode/launch.json
```

### Debugging Frontend

```bash
# Use browser DevTools (F12)
# Open Chrome DevTools for React debugging
# Use React Developer Tools extension

# Or use VS Code debugger
# See .vscode/launch.json for configuration
```

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change port in docker-compose.yml
```

### Docker Issues
```bash
# Clean up all containers/volumes
docker-compose down -v

# Rebuild images
docker-compose build --no-cache

# Start fresh
docker-compose up
```

### Node Modules Issues
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Git Conflicts
```bash
# Update your branch with develop
git fetch origin
git rebase origin/develop

# Resolve conflicts in editor
# Then continue rebase
git add .
git rebase --continue
```

## Getting Help

- **Documentation:** See `docs/` folder
- **Code Questions:** Ask in #engineering Slack
- **Technical Issues:** Create GitHub issue
- **Architecture Questions:** Discuss with tech lead

## Resources

- [Branching Strategy](./BRANCHING_STRATEGY.md)
- [Code Coverage Standards](./COVERAGE.md)
- [Environment Configuration](./ENVIRONMENT.md)
- [API Documentation](./API.md)
- [Architecture](./ARCHITECTURE.md)
- [Code Style Guide](./CODE_STYLE.md)

## Next Steps

1. ✅ Clone repository and install dependencies
2. ✅ Set up environment and start docker-compose
3. ✅ Create a feature branch
4. ✅ Make a small change and test
5. ✅ Create your first PR

## Onboarding Checklist

- [ ] Repository cloned and dependencies installed
- [ ] Docker environment running locally
- [ ] Can access frontend on http://localhost:3000
- [ ] Can access backend on http://localhost:3001
- [ ] Database connection verified
- [ ] Code editor configured (TypeScript, ESLint)
- [ ] Pre-commit hooks working (auto-format on commit)
- [ ] First feature branch created
- [ ] First PR submitted and reviewed
- [ ] CI/CD pipeline passing all checks

## Pair Programming

For more complex features or questions:
- Request a pair programming session in Slack
- Tech lead will review code and answer questions
- Use VS Code Live Share for remote pairing

## Career Development

- Contribute to at least one PR per week
- Review code from other team members
- Attend weekly engineering sync
- Suggest improvements to processes/documentation
- Lead a technical discussion after 3 months

Welcome aboard! 🚀
