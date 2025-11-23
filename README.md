# Project Template

A maintainable full-stack application template with a widget-based architecture, built with React, Express, PostgreSQL, and TypeScript.

## Project Structure

```
project/
├── frontend/          # React + TypeScript + Tailwind + Vite
├── backend/           # Express + TypeScript + PostgreSQL
├── database/          # Database migrations
├── e2e/              # Playwright E2E tests
└── Makefile          # Build automation
```

## Features

- **Widget-based architecture** with 12-column grid layout
- **Type-safe API contracts** - Backend generates TypeScript types for frontend
- **Storybook** for component development and styling
- **E2E testing** with Playwright
- **Monorepo structure** with npm workspaces

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL 12+

## Setup

### 1. Install Dependencies

```bash
make install
# or
npm install
```

### 2. Database Setup

Create a PostgreSQL database:

```bash
createdb your_database_name
```

### 3. Environment Variables

Create `backend/.env`:

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` and set:
- `DATABASE_URL` - PostgreSQL connection string

### 4. Run Migrations

```bash
cd backend
npm run migrate
```

### 5. Generate Types

```bash
cd backend
npm run generate-types
```

## Development

### Start Backend

```bash
npm run dev:backend
# or
cd backend && npm run dev
```

Backend runs on http://localhost:3001

### Start Frontend

```bash
npm run dev:frontend
# or
cd frontend && npm run dev
```

Frontend runs on http://localhost:3000

### Run Storybook

```bash
cd frontend
npm run storybook
```

### Run E2E Tests

```bash
npm run test:e2e
# or
cd e2e && npm test
```

## Build

```bash
make build
# or
npm run build
```

## Type Generation

The backend generates TypeScript types for the frontend. After changing API contracts:

```bash
cd backend
npm run generate-types
```

This updates `frontend/src/types/generated/api.ts` with the latest types.

## License

Private project


