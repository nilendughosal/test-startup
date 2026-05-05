# Docker Setup Guide

## Development Environment

### Start Services

```bash
docker-compose up
```

This starts:
- Frontend (Next.js) on http://localhost:3000
- Backend (Express) on http://localhost:3001
- PostgreSQL database on localhost:5432

### View Logs

```bash
docker-compose logs -f frontend  # Frontend logs
docker-compose logs -f backend   # Backend logs
docker-compose logs -f postgres  # Database logs
```

### Stop Services

```bash
docker-compose down
docker-compose down -v  # Also remove data volumes
```

## Production Build

### Build Backend Image

```bash
docker build -t backend:latest apps/backend/
```

### Run Container

```bash
docker run -p 3001:3001 -e NODE_ENV=production backend:latest
```

## Database

### Connect to PostgreSQL

```bash
docker-compose exec postgres psql -U dev -d company_dev
```

## Troubleshooting

See logs: `docker-compose logs [service-name]`
