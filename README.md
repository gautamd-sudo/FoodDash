# FoodDash

FoodDash is a comprehensive food delivery platform monorepo containing a customer app, driver app, restaurant dashboard, admin dashboard, and backend services. It uses Turborepo, pnpm workspaces, React, React Native, and NestJS.

## Prerequisites

- Node.js (v18 or higher recommended)
- pnpm (v8 or higher)
- Docker (for database services)

## Installation

1. Install dependencies at the monorepo root:
   ```bash
   pnpm install
   ```

## Workspaces / Apps

- `apps/customer-mobile`: Customer React Native app
- `apps/driver-mobile`: Driver React Native app
- `apps/restaurant-dashboard`: Restaurant React Dashboard
- `apps/admin-dashboard`: System Admin React Dashboard
- `apps/api`: NestJS Backend API
- `packages/ui`: Shared Material UI design system components
- `packages/shared`: Shared types, utilities, and constants

## Running Locally

To start the development servers for all web dashboards and apps, run:

```bash
pnpm dev
```

To run a specific application, use the `--filter` flag. For example, to run the admin dashboard:

```bash
pnpm --filter admin-dashboard dev
```

## Build

To build all apps and packages in the workspace:

```bash
pnpm build
```

## Linting & Formatting

Run ESLint across all projects:

```bash
pnpm lint
```

Format code via Prettier:

```bash
pnpm format
```

## Architecture Notes

- State Management: Redux Toolkit (RTK) and RTK Query
- UI Library: Material UI (v6 API style for dashboards)
- Backend Stack: NestJS, MongoDB/Mongoose, Redis, Socket.io
