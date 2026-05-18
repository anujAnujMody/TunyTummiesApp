# Tiny Tummies - Shared Package

Design tokens, TypeScript types, Supabase client.

## Contents
- `src/tokens/` — Colors, typography, spacing scales
- `src/types.ts` — TypeScript interfaces (Profile, Kid, School, MealPlan, Order)
- `src/api/` — Supabase client wrapper (used by apps)
- `src/components/` — Shared UI components (Button, Input, Card)
- `src/hooks/` — Shared React hooks
- `src/utils/` — Utility functions

## Conventions
- Named exports only (no default exports)
- Components accept `style`, `testID`, accessibility props
- Design tokens are single source of truth — never hardcode colors/spacing
- Types used by `apps/mobile` and Supabase Edge Functions
- No app-specific logic — this package is app-agnostic

## Adding New Types
1. Add to `src/types.ts`
2. Export from `src/index.ts`
3. Keep types immutable where possible
4. Use `readonly` for API response types

## Adding New Components
1. Check if existing component can be extended
2. Use design tokens for all styling
3. Add `testID` prop for E2E testing
4. Export from `src/index.ts`
5. Add unit test
