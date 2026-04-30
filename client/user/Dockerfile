
FROM node:20-alpine AS base

WORKDIR /app

FROM base AS deps

COPY package.json package-lock.json* ./

RUN \
  if [ -f package-lock.json ]; then \
    npm ci; \
  else \
    npm install; \
  fi

FROM base AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN mkdir -p public

# Server-side Next rewrites only (browser uses same-origin /api/users → nginx → user-server).
# Do not set NEXT_PUBLIC_API_URL in the image; see .dockerignore (excludes .env).
ARG USER_API_INTERNAL_URL=http://user-server:4004
ENV USER_API_INTERNAL_URL=$USER_API_INTERNAL_URL

RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ARG USER_API_INTERNAL_URL=http://user-server:4004
ENV USER_API_INTERNAL_URL=$USER_API_INTERNAL_URL

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
