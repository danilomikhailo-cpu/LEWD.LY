# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Application: NSFW Identity Forge

A tool for generating fictional personas (stage names, measurements, bios, social handles, payment links) for creative writing / role-play purposes.

### Artifacts
- **`artifacts/nsfw-identity-forge`** — React + Vite frontend
- **`artifacts/api-server`** — Express 5 API backend (port 8080)

### Features
- Generate random personas by gender preference
- Save identities to PostgreSQL database and get shareable URLs
- **Replit Auth** (OpenID Connect / PKCE) — login/logout via header
- **$12.99 payment gate** — shown before Save or Export JSON actions; displays app owner's payment handles (CashApp, Venmo, PayPal) in `src/components/PaymentDialog.tsx`
- **"Pay Me $12.99" button** — always visible in the header (`src/components/PayButton.tsx`)

### Payment Handle Configuration
To update your own payment handles, edit `OWNER_PAYMENTS` in:
- `artifacts/nsfw-identity-forge/src/components/PaymentDialog.tsx`
- `artifacts/nsfw-identity-forge/src/components/PayButton.tsx`

### Auth
Uses Replit Auth (OIDC). Sessions stored in PostgreSQL `sessions` table. Users stored in `users` table.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
