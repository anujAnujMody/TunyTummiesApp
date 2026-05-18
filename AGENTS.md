# Tiny Tummies - Monorepo

Yarn workspaces + Turborepo. School meal ordering platform.

## Structure
```
apps/
  mobile/           ← Expo React Native app (iOS/Android)
packages/
  shared/           ← Design tokens, types, Supabase client
  config/           ← ESLint, TypeScript, Jest presets
```

## Dependency Rules
- `apps/*` can depend on `packages/*`
- `packages/*` cannot depend on `apps/*`
- `apps/*` cannot depend on other `apps/*`
- Circular dependencies forbidden

## Commands (run from root)
```bash
yarn dev              # Start all apps (turbo)
yarn build            # Build all packages
yarn lint             # Lint all
yarn typecheck        # Type check all
yarn test             # Run all tests
```

## Code Standards
- TypeScript strict mode
- Named exports only (no default exports for components)
- Design tokens are source of truth — never hardcode colors/spacing
