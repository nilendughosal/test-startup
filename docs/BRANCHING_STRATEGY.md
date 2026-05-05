# Git Branching Strategy

This document outlines the branching strategy for the company monorepo.

## Overview

We use a modified Git Flow strategy optimized for continuous deployment and rapid iteration while maintaining stability.

**Key Principles:**
- `main` branch always production-ready
- `develop` branch for integration of features
- Feature branches for active development
- Release/hotfix branches for production

## Branch Types

### Main (Production)

**Purpose:** Production-ready code

**Rules:**
- Direct commits: NOT allowed
- Merges from: `release/*` and `hotfix/*` branches only
- Requires: Pull request review + all CI checks passing
- Branch protection: Enforced

**Naming:** `main` (fixed)

### Develop (Integration)

**Purpose:** Integration branch where features are merged before release

**Rules:**
- Direct commits: NOT allowed (use feature branches)
- Merges from: `feature/*`, `bugfix/*` branches
- Requires: Pull request review + CI checks
- Branch protection: Enforced

**Naming:** `develop` (fixed)

### Feature Branches

**Purpose:** New features and enhancements

**Rules:**
- Branch from: `develop`
- Merge to: `develop` via PR
- Requires: 1 approval + CI checks passing
- Delete after merge: Yes

**Naming Convention:**
```
feature/short-description
feature/auth-login-form
feature/user-dashboard
feature/api-pagination
```

### Bugfix Branches

**Purpose:** Bug fixes for non-production code

**Rules:**
- Branch from: `develop`
- Merge to: `develop` via PR
- Requires: 1 approval + CI checks
- Delete after merge: Yes

**Naming Convention:**
```
bugfix/short-description
bugfix/form-validation-error
bugfix/api-timeout-issue
```

### Release Branches

**Purpose:** Preparing production releases

**Rules:**
- Branch from: `develop`
- Merge to: `main` and `develop`
- Requires: 1 approval (can be expedited)
- Creates: Git tag for version
- Delete after merge: Yes

**Naming Convention:**
```
release/v1.0.0
release/v1.1.0
release/v2.0.0
```

**Versioning:** Follow Semantic Versioning (MAJOR.MINOR.PATCH)

### Hotfix Branches

**Purpose:** Critical production bug fixes

**Rules:**
- Branch from: `main`
- Merge to: `main` + `develop`
- Requires: 1 approval (expedited approval allowed)
- Creates: Git tag for patch version
- Delete after merge: Yes

**Naming Convention:**
```
hotfix/v1.0.1
hotfix/critical-security-fix
```

## Workflow Examples

### Feature Development

```bash
# 1. Create feature branch from develop
git checkout develop
git pull origin develop
git checkout -b feature/new-feature

# 2. Develop feature locally
# Make commits with descriptive messages

# 3. Push branch and create PR
git push origin feature/new-feature

# 4. Wait for review and CI checks to pass
# GitHub Actions runs lint, test, build

# 5. Merge via GitHub UI (squash or rebase)
# Delete branch after merge
```

### Creating a Release

```bash
# 1. Create release branch from develop
git checkout develop
git pull origin develop
git checkout -b release/v1.1.0

# 2. Update version numbers
# Update package.json, CHANGELOG.md, etc.
git commit -m "chore(release): v1.1.0"

# 3. Push and create PR to main
git push origin release/v1.1.0

# 4. Merge to main (requires approval)
# Create git tag: v1.1.0

# 5. Merge back to develop
# Ensure develop has release commits
```

### Hotfix for Production Bug

```bash
# 1. Create hotfix branch from main
git checkout main
git pull origin main
git checkout -b hotfix/v1.0.1

# 2. Fix the bug and test
git commit -m "fix(critical): security vulnerability"

# 3. Push and create PR to main
git push origin hotfix/v1.0.1

# 4. Expedited merge to main + create tag v1.0.1

# 5. Merge back to develop to keep in sync
```

## Commit Message Format

Follow Conventional Commits format:

```
type(scope): subject

body

footer
```

**Types:**
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Formatting/style changes
- `refactor:` Code refactoring
- `perf:` Performance improvements
- `test:` Test additions/changes
- `chore:` Build, dependencies, tooling
- `ci:` CI/CD changes

**Examples:**
```
feat(auth): add JWT token validation

fix(api): correct endpoint timeout handling

docs(readme): update installation instructions

chore(deps): upgrade TypeScript to v5.1
```

## Status Checks

All branches require these checks to pass before merge:
- ✅ Linting (ESLint)
- ✅ Type checking (TypeScript)
- ✅ Unit tests (Jest)
- ✅ Code coverage (minimum 70%)
- ✅ Build (production build verification)

## Best Practices

1. ✅ **Branch early, branch often**
   - Create branches for any work
   - Keeps feature isolated and safe

2. ✅ **Keep branches short-lived**
   - Merge within 2-3 days when possible
   - Reduces merge conflicts

3. ✅ **Write clear commit messages**
   - First line: 50 chars, imperative mood
   - Body: explain why, not what

4. ✅ **Review before merge**
   - At least 1 approval required
   - Discuss complex changes

5. ✅ **Delete merged branches**
   - Keeps repository clean
   - Reduces confusion

6. ❌ **Never force push to main or develop**
   - Use regular commits
   - Force push only on personal feature branches if absolutely necessary

7. ❌ **Never commit secrets**
   - Use environment variables
   - Check `.env.example` template

8. ❌ **Never directly commit to main or develop**
   - Always use feature branches + PR

## Troubleshooting

### Branch is behind develop
```bash
git checkout feature/my-feature
git fetch origin
git rebase origin/develop
git push --force-with-lease
```

### Need to sync develop after merge
```bash
git checkout develop
git pull origin develop
git checkout feature/my-feature
git rebase develop
```

### Accidental commit to main
```bash
# Create new branch from main
git checkout -b fix/revert-bad-commit
git revert <commit-hash>
# Create PR to fix
```

## Tools

- **Git Flow Extensions:** `git-flow` tool available
- **GitHub Branch Protection:** Configured for main/develop
- **GitHub Actions:** Automated status checks
- **Conventional Commits:** Enforced via pre-commit hooks

