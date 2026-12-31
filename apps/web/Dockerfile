# Build from the repository root: docker build -f apps/web/Dockerfile .

# ---- build: produce static files ----
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json tsconfig.base.json ./
COPY apps/web/package.json apps/web/
COPY packages/protocol/package.json packages/protocol/
COPY packages/rules/package.json packages/rules/
RUN npm ci --ignore-scripts -w @cafofo/web
COPY packages/protocol packages/protocol
COPY packages/rules packages/rules
COPY apps/web apps/web
RUN npm run build -w @cafofo/web

# ---- runtime: nginx serves the files and proxies /ws to the server ----
FROM nginx:alpine
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 80
