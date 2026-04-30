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

# Baked into the client bundle (same-origin API + sockets when empty).
ARG NEXT_PUBLIC_CHAT_API_URL=
ENV NEXT_PUBLIC_CHAT_API_URL=$NEXT_PUBLIC_CHAT_API_URL

# Next.js rewrites (server-side) → WhatsApp_group API container on Docker network.
ARG CHAT_API_INTERNAL_URL=http://whatsapp-group-server:4002
ENV CHAT_API_INTERNAL_URL=$CHAT_API_INTERNAL_URL

# Rewrites /api/auth/* → user-server (session cookies on same host in production).
ARG USER_API_INTERNAL_URL=http://user-server:4004
ENV USER_API_INTERNAL_URL=$USER_API_INTERNAL_URL

RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ARG USER_API_INTERNAL_URL=http://user-server:4004
ENV USER_API_INTERNAL_URL=$USER_API_INTERNAL_URL

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
