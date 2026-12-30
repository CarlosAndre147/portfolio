# syntax=docker/dockerfile:1
FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# CI=true keeps the prebuild from recording new dates, which would never reach the repository.
ENV CI=true ASTRO_TELEMETRY_DISABLED=1
ARG PUBLIC_SITE_URL
ARG PUBLIC_EMAILJS_SERVICE_ID
ARG PUBLIC_EMAILJS_TEMPLATE_ID
ARG PUBLIC_EMAILJS_PUBLIC_KEY
RUN npm run build

FROM caddy:2.11-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
USER nobody
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --start-interval=1s \
    CMD wget -q -O /dev/null http://127.0.0.1:3000/en || exit 1
