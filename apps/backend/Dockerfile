# Build stage
FROM node:20-alpine as builder

WORKDIR /app

COPY package*.json ./
COPY apps/backend/package*.json ./apps/backend/
COPY packages/shared/package*.json ./packages/shared/
COPY turbo.json tsconfig.base.json ./

RUN npm install
RUN npm run build --workspace=shared
RUN npm run build --workspace=backend

# Production stage
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production
EXPOSE 3001

RUN apk add --no-cache dumb-init
RUN npm install -g pm2

COPY package*.json ./
COPY apps/backend/package*.json ./apps/backend/
COPY packages/shared/package*.json ./packages/shared/

RUN npm install --only=production

COPY --from=builder /app/apps/backend/dist ./apps/backend/dist
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist

ENTRYPOINT ["dumb-init", "--"]
CMD ["pm2-runtime", "start", "apps/backend/dist/index.js"]
