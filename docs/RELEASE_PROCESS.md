# Release and Deployment Process

This document outlines how we release new versions and deploy to production.

## Release Types

### Major Release (v1.0.0 → v2.0.0)
- Breaking changes to API or functionality
- Significant new features
- Timeline: As needed (quarterly)

### Minor Release (v1.0.0 → v1.1.0)
- New features, no breaking changes
- Enhancements and improvements
- Timeline: Every 2-4 weeks

### Patch Release (v1.0.0 → v1.0.1)
- Bug fixes only
- Security patches
- Timeline: As needed (typically weekly)

## Pre-Release Checklist

### 1 Week Before Release

- [ ] Create release branch from `develop`
- [ ] Run comprehensive test suite locally
- [ ] Review CHANGELOG draft
- [ ] Prepare release notes
- [ ] Notify team of release window

### Release Day

- [ ] Merge release branch to `main` via PR
- [ ] Create git tag: `v{version}`
- [ ] Merge release branch back to `develop`
- [ ] Update version in package.json
- [ ] Push to GitHub with tags

## Release Steps

### Step 1: Create Release Branch

```bash
git checkout develop
git pull origin develop
git checkout -b release/v1.2.0
```

### Step 2: Update Version Numbers

**apps/backend/package.json:**
```json
{
  "version": "1.2.0"
}
```

**apps/frontend/package.json:**
```json
{
  "version": "1.2.0"
}
```

**Root package.json:**
```json
{
  "version": "1.2.0"
}
```

### Step 3: Update CHANGELOG

Add entry to `CHANGELOG.md`:

```markdown
## [1.2.0] - 2026-05-15

### Added
- User authentication system
- Dashboard analytics

### Fixed
- Login form validation bug
- API timeout issues

### Changed
- Updated dependencies
- Improved error messages
```

### Step 4: Commit Changes

```bash
git add package.json package-lock.json CHANGELOG.md
git commit -m "chore(release): v1.2.0"
git push origin release/v1.2.0
```

### Step 5: Create Pull Request

- Title: `Release: v1.2.0`
- Description: List major features and fixes
- Reviewers: Engineering leads

### Step 6: Merge to Main

After approval:
```bash
git checkout main
git pull origin main
git merge release/v1.2.0
git tag v1.2.0
git push origin main
git push origin v1.2.0
```

### Step 7: Merge Back to Develop

```bash
git checkout develop
git pull origin develop
git merge main
git push origin develop
```

### Step 8: Delete Release Branch

```bash
git branch -d release/v1.2.0
git push origin --delete release/v1.2.0
```

## Deployment

### Development Deployment
- Automatic on `develop` branch
- Runs on every merge
- Environment: `staging`

### Production Deployment
- Manual after release
- Requires: Release tag on `main`
- Environment: `production`

### Deployment Commands

```bash
# Staging deployment
docker-compose -f docker-compose.staging.yml up -d

# Production deployment
docker-compose -f docker-compose.production.yml up -d
```

## Rollback Procedure

If critical issue discovered in production:

### Option 1: Fix Forward
```bash
# Create hotfix branch from main
git checkout hotfix/v1.2.1
# Fix the issue
# Merge to main, create tag v1.2.1
# Deploy v1.2.1
```

### Option 2: Rollback
```bash
# Revert to previous tag
git checkout v1.1.0
git tag -a v1.2.0-rollback
# Re-deploy previous version
docker-compose -f docker-compose.production.yml up -d
```

## Post-Release

- [ ] Announce release on team Slack
- [ ] Update documentation if needed
- [ ] Monitor production metrics
- [ ] Gather feedback from users
- [ ] Plan next release

## Release Cadence

**Planned Releases:**
- Every 2-4 weeks (minor versions)
- Or as needed (hotfixes)

**Release Window:**
- Tuesday-Thursday, 10:00 AM
- Avoid Friday releases when possible
- No releases on company holidays

## Communication

### Before Release
- Post in #engineering Slack channel
- Notify stakeholders of changes
- Share release notes draft

### During Release
- Real-time updates in Slack
- Monitor application health
- Standby for rollback if needed

### After Release
- Post final release notes
- Share metrics and results
- Collect feedback

