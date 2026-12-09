# ==============================================================================
# Humming Drops & MedCity Smiles - Production Multi-Stage Dockerfile
# Optimized for Next.js 15 App Router on Railway PaaS
# ==============================================================================

# ------------------------------------------------------------------------------
# Stage 1: Base Image with Alpine & glibc compatibility
# ------------------------------------------------------------------------------
FROM node:20-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# ------------------------------------------------------------------------------
# Stage 2: Dependencies Installation
# ------------------------------------------------------------------------------
FROM base AS deps
WORKDIR /app

# Copy dependency manifests
COPY package.json package-lock.json ./

# Install clean production and development dependencies for build step.
# npm can crash with "Exit handler never called" yet exit 0, leaving an empty
# node_modules; the check makes that fail here instead of as "next: not found".
# Fewer parallel sockets + more retries survive flaky networks (ECONNRESET).
RUN npm ci --no-audit --no-fund --maxsockets=6 --fetch-retries=5 \
      --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000 \
    && test -x node_modules/.bin/next

# ------------------------------------------------------------------------------
# Stage 3: Application Builder
# ------------------------------------------------------------------------------
FROM base AS builder
WORKDIR /app

# Bring installed node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Disable Next.js anonymous telemetry collection
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# NEXT_PUBLIC_* values present at build time are inlined by Next.js into
# the client bundle. These are non-sensitive configuration defaults.
ARG NEXT_PUBLIC_APP_URL
ARG NEXT_PUBLIC_CHECKOUT_MODE
ARG NEXT_PUBLIC_RAZORPAY_KEY_ID
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL
ENV NEXT_PUBLIC_CHECKOUT_MODE=$NEXT_PUBLIC_CHECKOUT_MODE
ENV NEXT_PUBLIC_RAZORPAY_KEY_ID=$NEXT_PUBLIC_RAZORPAY_KEY_ID

# Build Next.js application with standalone output mode
RUN npm run build

# ------------------------------------------------------------------------------
# Stage 4: Production Runner (Ultra-lean, unprivileged non-root execution)
# ------------------------------------------------------------------------------
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Create dedicated non-root system group and user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy static assets and public directory
COPY --from=builder /app/public ./public

# Prepare .next directory with correct ownership
RUN mkdir .next && chown nextjs:nodejs .next

# Local-disk storage fallback (src/lib/storage.ts, dev/test only when
# Cloudinary isn't configured) writes under cwd (/app) at runtime --
# needs to be writable by the non-root user, same as .next above.
RUN mkdir .local-storage && chown nextjs:nodejs .local-storage

# Leverage Next.js standalone output to drastically reduce image size (<120MB)
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Migration runner: SQL files, the script, and drizzle-orm (not traced into standalone).
COPY --from=builder --chown=nextjs:nodejs /app/drizzle ./drizzle
COPY --from=builder --chown=nextjs:nodejs /app/scripts/migrate.mjs ./scripts/migrate.mjs
COPY --from=deps --chown=nextjs:nodejs /app/node_modules/drizzle-orm ./node_modules/drizzle-orm

# Drop root privileges
USER nextjs

# Expose standard container port
EXPOSE 3000

# Start Next.js standalone Node server
# Apply pending migrations, then start. A failed migration stops the container,
# so the platform healthcheck fails and the previous deploy keeps serving.
CMD ["sh", "-c", "node scripts/migrate.mjs && exec node server.js"]
