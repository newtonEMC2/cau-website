---
name: docker
description: How to write a Dockerfile — one multi-stage file per app (base → deps → dev | build → runner), built from the app's own folder with pnpm. Use when adding or changing a Dockerfile or .dockerignore, or containerising an app.
---

# Dockerfile pattern

One `Dockerfile` + `.dockerignore` per app. Build context is the app's folder, which has its own lockfile.

Stages: `base` → `deps` → `dev` | `build` → `runner`.

## Shared stages

Every app starts with these two stages.

```dockerfile
# syntax=docker/dockerfile:1

FROM node:<major>-alpine AS base
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH
RUN corepack enable && corepack prepare pnpm@<version> --activate
WORKDIR /app
# pnpm-workspace.yaml holds allowBuilds, so installs need it too.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

FROM base AS deps
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile
```

## Node (Express API)

```dockerfile
# Local dev: sources are bind-mounted, the watcher reloads.
FROM deps AS dev
COPY . .
CMD ["pnpm", "exec", "tsx", "watch", "src/server.ts"]

FROM deps AS build
COPY . .
RUN pnpm build

# Runtime only needs production deps, not the TypeScript toolchain.
FROM base AS prod-deps
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile --prod

FROM node:<major>-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY package.json ./
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
EXPOSE <port>
CMD ["node", "dist/server.js"]
```

Worker: same as Node, without `EXPOSE` or `PORT`.

## Next.js

Requires `output: "standalone"` in `next.config.ts`. Standalone already bundles its runtime deps, so there's no `prod-deps`.

```dockerfile
FROM deps AS dev
COPY . .
CMD ["pnpm", "exec", "next", "dev", "--hostname", "0.0.0.0"]

FROM deps AS build
# Client vars are inlined at build time.
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
COPY . .
RUN pnpm build

FROM node:<major>-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Docker sets HOSTNAME to the container id; server.js binds to it.
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
# Owned by node so the server can write its cache under .next/.
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
```

## SPA (nginx)

Built with Vite, served as static files. No `prod-deps`: nothing from `node_modules` ships.

```dockerfile
FROM deps AS dev
COPY . .
CMD ["pnpm", "exec", "vite", "--host", "0.0.0.0"]

FROM deps AS build
# The proxy serves the backend under /api on the app's own host
ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL
COPY . .
RUN pnpm build

# Unprivileged image: runs as nginx on 8080, no root needed.
FROM nginxinc/nginx-unprivileged:<version>-alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
USER nginx
EXPOSE 8080
```

`nginx.conf`, next to the Dockerfile:

```nginx
server {
  listen 8080;
  root /usr/share/nginx/html;

  # Hashed filenames change on every build, so cache them forever.
  location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
  }

  # Always revalidate so new deploys are picked up.
  location = /index.html {
    add_header Cache-Control "no-cache";
  }

  # Client-side routing: unknown paths fall back to the SPA.
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

## Rules

- Final stage is always `runner`. `dev` binds to `0.0.0.0`.
- Client build-time vars are `ARG` + `ENV` in `build`. Secrets come from runtime env, never the image.
- Runners are non-root: `USER node` on Node images, `USER nginx` on nginx-unprivileged.
- Exec-form `CMD`, pinned alpine base images. Healthchecks live in compose.
- `.dockerignore`: `node_modules`, build output, `.env*`, `.git`, editor/OS files, `Dockerfile` itself.
- Short comments explaining **why** a stage or setting exists.
