FROM node:22-alpine AS base

# 1. Install dependencies
FROM base AS deps
WORKDIR /app/frontend/customer_portal
COPY frontend/customer_portal/package.json frontend/customer_portal/package-lock.json* ./
RUN npm ci

# 2. Rebuild the source code (monorepo root context required for frontend/packages/shared_ui)
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/frontend/customer_portal/node_modules ./frontend/customer_portal/node_modules
COPY frontend/packages/shared_ui ./frontend/packages/shared_ui
COPY frontend/customer_portal ./frontend/customer_portal
WORKDIR /app/frontend/customer_portal
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ARG NEXT_PUBLIC_APP_NAME=DataExtraction
ENV NEXT_PUBLIC_APP_NAME=${NEXT_PUBLIC_APP_NAME}
RUN npm run build

# 3. Production runner (standalone traces preserve frontend/customer_portal/ layout)
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup -S dataextraction && adduser -S dataextraction -G dataextraction

COPY --from=builder --chown=dataextraction:dataextraction /app/frontend/customer_portal/.next/standalone ./
COPY --from=builder --chown=dataextraction:dataextraction /app/frontend/customer_portal/.next/static ./frontend/customer_portal/.next/static
COPY --from=builder --chown=dataextraction:dataextraction /app/frontend/customer_portal/public ./frontend/customer_portal/public

USER dataextraction

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

HEALTHCHECK --interval=30s --timeout=10s --start-period=20s --retries=3 \
    CMD wget -qO- http://localhost:3000/api/health 2>/dev/null || exit 1

CMD ["node", "frontend/customer_portal/server.js"]
