# Project Template Structure

This template provides a clean starting point for full-stack TypeScript projects with:

## Key Features

1. **Monorepo Structure** - Uses npm workspaces for managing multiple packages
2. **Type-Safe API** - Backend generates TypeScript types for frontend
3. **Database Migrations** - Structured migration system
4. **E2E Testing** - Playwright setup for end-to-end tests
5. **Component Development** - Storybook ready (install separately if needed)

## Directory Structure

```
project/
├── backend/              # Express + TypeScript + PostgreSQL
│   ├── src/
│   │   ├── db/          # Database connection
│   │   ├── routes/      # API routes
│   │   ├── scripts/     # Migration, seed, type generation scripts
│   │   ├── services/    # Business logic
│   │   ├── types/       # Type definitions and Zod schemas
│   │   └── server.ts    # Express server
│   └── package.json
├── frontend/            # React + TypeScript + Vite + Tailwind
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── stories/     # Storybook stories
│   │   ├── types/       # Generated types from backend
│   │   └── App.tsx      # Main app component
│   └── package.json
├── database/            # SQL migration files
│   └── migrations/
├── e2e/                 # Playwright E2E tests
│   └── tests/
└── package.json         # Root workspace config
```

## Getting Started

1. **Rename the project**: Update `package.json` name and README
2. **Set up database**: Create PostgreSQL database and update `.env`
3. **Install dependencies**: `npm install`
4. **Run migrations**: `cd backend && npm run migrate`
5. **Generate types**: `cd backend && npm run generate-types`
6. **Start development**: `npm run dev`

## Customization

### Backend
- Update `backend/src/types/api.ts` with your schemas
- Add routes in `backend/src/routes/`
- Add services in `backend/src/services/`
- Update `backend/src/server.ts` to register routes

### Frontend
- Update `frontend/src/App.tsx` with your UI
- Add components in `frontend/src/components/`
- Import generated types from `frontend/src/types/generated/api.ts`

### Database
- Add migrations in `database/migrations/`
- Update seed script in `backend/src/scripts/seed.ts`

## Type Generation

The backend automatically generates TypeScript types for the frontend:

1. Define schemas in `backend/src/types/api.ts` using Zod
2. Import schemas in `backend/src/scripts/generateTypes.ts`
3. Run `npm run generate-types` in backend directory
4. Types are generated in `frontend/src/types/generated/api.ts`

## Notes

- All project-specific code has been removed (example routes, widgets, etc.)
- Configuration files are ready to use
- Storybook configuration is included but not installed (add if needed)
- E2E tests are set up with Playwright


