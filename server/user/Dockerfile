FROM node:20-alpine

RUN apk add --no-cache libc6-compat openssl

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma
RUN npm ci

COPY src ./src
COPY tsconfig.json ./

RUN npx prisma generate --schema prisma/schema.prisma
RUN npm run build
RUN npm prune --omit=dev

ENV NODE_ENV=production
EXPOSE 4004

CMD ["node", "dist/server.js"]
