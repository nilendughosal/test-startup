# ADR 0001: Use Turborepo Monorepo for Project Structure

**Status:** Accepted  
**Date:** 2026-05-05  
**Deciders:** CTO, Engineering Lead  

## Context

We are building a startup with frontend (Next.js) and backend (Express) components that need to share types and utilities. We needed to decide between:
- Multi-repository (separate repos for frontend/backend)
- Monorepo (single repo with workspaces)

## Decision

We chose **Turborepo monorepo** with npm workspaces because:

1. **Shared Code:** Common types and utilities in `packages/shared`
2. **Simplified Dependency Management:** All packages managed in one place
3. **Consistent Tooling:** Same ESLint, Prettier, TypeScript config
4. **Coordinated Releases:** Frontend and backend versioned together
5. **Easier Onboarding:** Single clone, one npm install

## Consequences

### Positive
- ✅ Type-safe frontend-backend communication
- ✅ Reduced boilerplate across apps
- ✅ Easier refactoring of shared code
- ✅ Single CI/CD pipeline for all code
- ✅ Simpler deployment coordination

### Negative
- ❌ Larger repository size over time
- ❌ All code in single git history
- ❌ Potential for circular dependencies

### Neutral
- ○ Slightly steeper learning curve for Turborepo
- ○ More complex CI/CD configuration

## Alternatives Considered

### Option A: Multi-Repository
- Separate repos for frontend/backend/shared
- Advantage: Cleaner separation of concerns
- Disadvantage: Complexity managing shared packages, harder to keep in sync

### Option B: Git Submodules  
- Single monorepo with git submodules for apps
- Advantage: More flexible
- Disadvantage: Complex git workflows, not recommended

## Implementation Plan

1. ✅ Set up npm workspaces structure
2. ✅ Configure Turborepo for task orchestration
3. ✅ Establish shared package (`packages/shared`)
4. ✅ Configure shared TypeScript config
5. ✅ Set up unified CI/CD pipeline
6. ✅ Document monorepo conventions

## References

- [Turborepo Documentation](https://turbo.build)
- [npm Workspaces](https://docs.npmjs.com/cli/v7/using-npm/workspaces)
- [Monorepo Best Practices](https://monorepo.tools/)
