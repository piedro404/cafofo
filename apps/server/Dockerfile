# Build from the repository root: docker build -f apps/server/Dockerfile .
# --ignore-scripts skips `prepare`, which installs git hooks: there is no git in the image.

# ---- build: compile TypeScript ----
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json tsconfig.base.json ./
COPY apps/server/package.json apps/server/
COPY packages/protocol/package.json packages/protocol/
RUN npm ci --ignore-scripts -w @cafofo/server
COPY packages/protocol packages/protocol
COPY apps/server apps/server
RUN npm run build -w @cafofo/server

# ---- runtime: only what production needs ----
FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/server/package.json apps/server/
COPY packages/protocol/package.json packages/protocol/
RUN npm ci --omit=dev --ignore-scripts -w @cafofo/server && npm cache clean --force
COPY --from=build /app/apps/server/dist apps/server/dist
COPY apps/server/maps apps/server/maps
WORKDIR /app/apps/server
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "dist/index.js"]
