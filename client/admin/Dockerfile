
FROM node:20-alpine AS base

WORKDIR /app
# Stage 1: Install dependencies
FROM base AS deps

# Copy package files
COPY package.json package-lock.json* ./


# Install dependencies
RUN \
  if [ -f package-lock.json ]; then \
    npm ci; \
  else \
    npm install; \
  fi

# Stage 2: Build the application
FROM base AS builder
WORKDIR /app


COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Next.js may have no `public/`; runner still COPYs it, so ensure directory exists
RUN mkdir -p public

# Express admin API base (Docker DNS). Not exposed to the browser — avoids mixed-content / invalid hostnames in the client bundle.
ARG ADMIN_API_INTERNAL_URL=http://localhost:4000
ENV ADMIN_API_INTERNAL_URL=$ADMIN_API_INTERNAL_URL

# Build the application
RUN npm run build

# Stage 3: Production runner
FROM node:20-alpine  AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy public assets
COPY --from=builder /app/public ./public
# Copy Next standalone server
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
# Copy static assets
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static


USER nextjs

EXPOSE 3001

ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
