FROM node:20-alpine

RUN apk add --no-cache libc6-compat

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

ENV NODE_ENV=production
ENV PORT=4002
EXPOSE 4002

# TypeScript entry uses .ts imports; tsx is the production runner (see package.json "start").
CMD ["npx", "tsx", "index.ts"]
