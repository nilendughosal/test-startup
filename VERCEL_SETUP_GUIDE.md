# Vercel Project Setup Guide

## Phase 1: Vercel Account & Project Creation

### 1.1 Create/Login to Vercel
- [ ] Go to https://vercel.com
- [ ] Sign up with GitHub account
- [ ] Authorize Vercel to access GitHub
- [ ] Complete account setup

### 1.2 Import GitHub Repository
- [ ] In Vercel dashboard, click "Add New..." → "Project"
- [ ] Select GitHub account
- [ ] Search for the repository (should appear in the list)
- [ ] Click "Import"

### 1.3 Configure Project Settings
- [ ] Project name: Verify it matches repo name
- [ ] Framework preset: Next.js (should auto-detect)
- [ ] Root directory: `./` (or `./apps/web` if monorepo structure)
- [ ] Build command: `npm run build` or `yarn build`
- [ ] Output directory: `.next` (Next.js default)
- [ ] Install command: `npm install` or `yarn install`

### 1.4 Environment Variables
- [ ] Add production environment variables:
  - `NEXT_PUBLIC_API_URL`: `https://api.yourdomain.com` (update after backend ready)
  - `NEXT_PUBLIC_ENV`: `production`
  - `DATABASE_URL`: (will configure after AWS RDS ready)
  - Any third-party API keys needed by frontend
- [ ] Add preview environment variables (staging):
  - `NEXT_PUBLIC_API_URL`: `https://staging-api.yourdomain.com`
  - `NEXT_PUBLIC_ENV`: `staging`

## Phase 2: GitHub Integration

### 2.1 Deployment Settings
- [ ] Production branch: `main`
- [ ] Preview deployments: Enabled for all pull requests
- [ ] Comments on PRs: Enabled
- [ ] Redeploy on push: Enabled

### 2.2 GitHub Branch Protection (Optional but Recommended)
- [ ] Require status checks to pass before merging:
  - Vercel deployment preview must succeed
  - Any CI/CD tests must pass

### 2.3 Automatic Deployments
- [ ] Verify that pushing to `main` triggers production deployment
- [ ] Verify that creating PRs triggers preview deployments
- [ ] Check that preview deployment URL is generated

## Phase 3: Custom Domain Setup

### 3.1 Domain Configuration
- [ ] In Vercel project settings → Domains
- [ ] Add domain: `yourdomain.com`
- [ ] Add subdomain: `app.yourdomain.com` (for frontend)
- [ ] Configure DNS records as shown by Vercel
  - For apex domain: Add CNAME or A records
  - For subdomains: Add CNAME record

### 3.2 SSL/HTTPS
- [ ] Vercel provides free SSL certificates automatically
- [ ] Verify certificates are active for all domains
- [ ] SSL auto-renewal should be enabled

## Phase 4: Monitoring & Performance

### 4.1 Enable Web Analytics
- [ ] In project settings → Analytics
- [ ] Enable Vercel Web Analytics (free tier)
- [ ] Track Core Web Vitals and user interactions

### 4.2 Performance Optimization
- [ ] Enable Image Optimization
- [ ] Configure Caching headers
- [ ] Enable GZIP compression (default)
- [ ] Set up Edge Caching for static assets

### 4.3 Security Headers
- [ ] Configure security headers in `vercel.json` or `next.config.js`:
  - X-Content-Type-Options: nosniff
  - X-Frame-Options: SAMEORIGIN
  - Strict-Transport-Security: max-age=31536000
  - Content-Security-Policy: appropriate policy

## Phase 5: Environment-Specific Configuration

### 5.1 Staging Environment
- [ ] Create staging branch (e.g., `staging` or `develop`)
- [ ] Add as separate Vercel project or use Git branch deployments
- [ ] Configure separate environment variables for staging
- [ ] Different API endpoint for staging backend

### 5.2 Development Environment
- [ ] Use local `npm run dev` or `yarn dev` for development
- [ ] Create `.env.local` for local environment variables
- [ ] Test locally before pushing to branches

## Phase 6: Deployment Workflow

### 6.1 Initial Deployment
- [ ] Push to `main` branch
- [ ] Verify Vercel detects commit and starts deployment
- [ ] Check build logs for any errors
- [ ] Verify deployment succeeded
- [ ] Test the live deployment URL

### 6.2 Monitoring Deployments
- [ ] Set up email notifications for failed deployments
- [ ] Monitor deployment logs in Vercel dashboard
- [ ] Check performance metrics after deployment

## Phase 7: Integration with Backend

### 7.1 API Integration Configuration
- [ ] Once AWS backend is ready, update API URL environment variables:
  - Production: `https://api.yourdomain.com`
  - Staging: `https://staging-api.yourdomain.com`
- [ ] Configure CORS in backend to allow Vercel deployment domain
- [ ] Test API connectivity from frontend

### 7.2 Authentication Flow
- [ ] Set up session/JWT handling
- [ ] Configure authentication cookies/tokens for HTTPS
- [ ] Set SameSite cookie policy appropriately
- [ ] Test login/logout flow end-to-end

## Phase 8: CI/CD Integration

### 8.1 GitHub Actions (Optional)
- [ ] Set up GitHub Actions for additional checks:
  - Linting
  - Type checking (TypeScript)
  - Unit tests
  - Build validation
- [ ] Configure as required status check before merge

### 8.2 Preview Deployments
- [ ] Verify preview deployments work on PR creation
- [ ] Check preview deployment comments on PRs
- [ ] Verify rollback/cleanup on PR close

## Estimated Costs

| Feature | Cost | Notes |
|---------|------|-------|
| Standard Plan | $0 | Free for most use cases |
| Additional compute | $0 | Free Serverless Functions up to limits |
| Analytics | $0 | Free tier |
| **Total** | **$0-20/month** | Likely free during MVP |

## Vercel File Structure in Code

```
apps/web/              # Next.js frontend app
├── public/            # Static assets
├── src/
│  ├── pages/          # Page routes
│  ├── components/     # React components
│  ├── styles/         # CSS modules/styles
│  └── lib/            # Utility functions
├── package.json
├── tsconfig.json
├── next.config.js     # Next.js configuration
├── .env.local         # Local environment variables (git ignored)
└── vercel.json        # Vercel deployment config
```

## Example vercel.json

```json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "status": 307,
      "headers": {
        "location": "https://api.yourdomain.com/$1"
      }
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "SAMEORIGIN"
        },
        {
          "key": "Strict-Transport-Security",
          "value": "max-age=31536000; includeSubDomains"
        }
      ]
    }
  ]
}
```

## Next Steps After Vercel Setup

1. Deploy initial Next.js application to Vercel
2. Verify automatic deployments work
3. Set up custom domain
4. Configure API integration once backend is ready
5. Set up monitoring and analytics
