# Branch Protection Rules

This document outlines the branch protection rules that should be configured in GitHub for this repository.

## Main Branch Protection (`main`)

**Purpose:** Production-ready code. Protects against breaking changes.

### Configuration
```
Branch name pattern: main
```

### Rules
- ✅ Require a pull request before merging
  - Required number of approvals: **1**
  - Require review from code owners: **Yes**
  - Dismiss stale PR approvals when new commits are pushed: **Yes**
  - Require approval of the most recent reviewable push: **Yes**

- ✅ Require status checks to pass before merging
  - Required checks:
    - `lint` (ESLint)
    - `type-check` (TypeScript)
    - `test` (Jest + coverage)
    - `build` (Production build)
  - Require branches to be up to date before merging: **Yes**

- ✅ Require conversation resolution before merging: **Yes**
- ✅ Require code reviews before merging
- ✅ Include administrators: **Yes** (enforces even for admins)
- ✅ Require status checks to pass

### Restrictions
- ❌ Allow force pushes: **No**
- ❌ Allow deletions: **No**

### Signing Requirements
- Require signed commits: **Recommended** (optional for startup)

## Develop Branch Protection (`develop`)

**Purpose:** Integration branch. Merges features before main.

### Configuration
```
Branch name pattern: develop
```

### Rules
- ✅ Require a pull request before merging
  - Required number of approvals: **1**
  - Require review from code owners: **Yes**

- ✅ Require status checks to pass before merging
  - Required checks: Same as main
  - Require branches to be up to date: **Yes**

- ✅ Require conversation resolution: **Yes**

### Restrictions
- ❌ Allow force pushes: **No**
- ❌ Allow deletions: **No**

## Feature Branch Naming

To enable auto-protection of feature branches:

```
Branch name pattern: feature/*
```

### Rules
- ✅ Require a pull request before merging
  - Required approvals: **1**
- ✅ Require status checks to pass
- ❌ Allow force pushes: **No**

## Hotfix Branch Protection

```
Branch name pattern: hotfix/*
```

### Rules (Relaxed for critical fixes)
- ✅ Require status checks to pass
- ✅ Require 1 approval (can be expedited)
- ⚠️ Allow force pushes to hotfix branches only if truly necessary

## Enforce Rules for Administrators

All rules apply to administrators and repository owners.

## CODEOWNERS File

Location: `.github/CODEOWNERS`

Automatically request reviews from designated owners:

```
# Default owners for everything
*       @engineering-team

# Frontend code
/apps/frontend/     @frontend-leads
/packages/shared/   @tech-leads

# Backend code
/apps/backend/      @backend-leads

# Configuration
/docker-compose.yml @devops-team
/.github/workflows/ @devops-team
```

## Implementation Steps

1. Navigate to **Settings > Branches** in GitHub
2. Click **Add rule** for each branch pattern
3. Configure settings as outlined above
4. Click **Create** to save each rule
5. Update CODEOWNERS file in repository

## Status Checks

These GitHub Actions workflows must pass before merge:

1. **lint** - ESLint code quality checks
2. **type-check** - TypeScript type checking
3. **test** - Jest unit tests with coverage
4. **build** - Production build verification

All must complete successfully.

## Troubleshooting

### "Branch is out of date"
- Click "Update branch" to merge latest changes from base branch
- Requires branch to be up to date per protection rules

### "Required reviewers"
- Request review from @CODEOWNERS
- At least one approval required

### "Status checks failed"
- View GitHub Actions logs
- Fix failing tests, lint, or build issues
- Push fix to update PR

## Future Enhancements

- [ ] Automated rollback procedures
- [ ] Scheduled branch protection audits
- [ ] Require Snyk security scanning
- [ ] Require Codecov coverage verification
- [ ] Integrate with Slack for approvals

