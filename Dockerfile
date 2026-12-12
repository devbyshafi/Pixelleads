FROM node:20-bookworm-slim AS base
RUN apt-get update -y \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app

FROM base AS deps
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
  npm ci --ignore-scripts

FROM deps AS builder
WORKDIR /app
COPY . .
ENV APP_URL=http://localhost:3002 \
  AUTH_SECRET=0000000000000000000000000000000000000000000000000000000000000000 \
  DATABASE_URL=postgresql://pixelleads:pixelleads@postgres:5432/pixelleads \
  NEXTAUTH_URL=http://localhost:3002 \
  REDIS_URL=redis://redis:6379
RUN npx prisma generate
RUN --mount=type=cache,target=/app/.next/cache \
  PIXELLEADS_CONTAINER_BUILD=1 npm run build

FROM base AS web
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma
EXPOSE 3000
CMD ["node", "server.js"]

# Keep Prisma, the job handlers and their runtime dependencies. The web UI,
# compiler and development tools belong to the builder only.
FROM builder AS worker-deps
RUN --mount=type=cache,target=/root/.npm \
  npm pkg delete dependencies.next dependencies.next-auth dependencies.react \
    dependencies.react-dom dependencies.react-icons dependencies.recharts \
    dependencies.framer-motion dependencies.@auth/prisma-adapter \
  && npm prune --omit=dev --ignore-scripts --no-audit --no-fund \
  && test -f node_modules/.prisma/client/index.js

FROM base AS worker
WORKDIR /app
ENV NODE_ENV=production
COPY --from=worker-deps /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/src/lib ./src/lib
COPY --from=builder /app/src/server ./src/server
COPY --from=builder /app/src/worker ./src/worker
COPY --from=builder /app/scripts ./scripts
CMD ["node", "src/worker/index.mjs"]
