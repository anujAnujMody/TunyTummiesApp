# Tiny Tummies Mobile App

Expo SDK 55, React Native 0.83, React 19, TypeScript.

## Commands
```bash
yarn start            # Expo dev server
yarn android          # Run on Android emulator/device
yarn ios              # Run on iOS simulator
yarn web              # Run in browser
yarn lint             # ESLint
yarn typecheck        # TypeScript check
yarn test             # Jest unit tests
yarn test:watch       # Jest watch mode
yarn test:coverage    # Jest with coverage report
```

## Architecture
```
app/                    ← Expo Router (file-based routing)
  (auth)/               ← Auth route group
  (parent)/             ← Parent dashboard route group
  (admin)/              ← Admin route group
  _layout.tsx           ← Root layout
src/
  features/             ← Feature modules (auth, parent, admin)
  shared/               ← Shared components, hooks, utils
  config/               ← App config, constants
```

## Routing
- Route groups in parentheses: `(auth)`, `(parent)`, `(admin)`
- Each group has `_layout.tsx` with route guards
- Auth guard redirects to `(auth)` if not authenticated
- RBAC guard redirects parent/admin to correct group

## State Management
- Zustand stores in `src/features/<feature>/store.ts`
- No Redux, no Context for state (only for providers)

## Testing
- Unit: Jest + `@testing-library/react-native`
- E2E: Maestro flows in `.maestro/` at repo root
- `testID` props on all interactive elements

## Metro Bundler
- If bundler hangs: `yarn start --clear`
- If native modules change: `npx expo run:android` (rebuild)
- Dev client required for native modules (Firebase, etc.)

## Imports from shared package
```typescript
import { colors, typography, spacing } from '@tiny-tummies/shared'
import { supabaseApi } from '@tiny-tummies/shared'
import type { Profile, Kid } from '@tiny-tummies/shared'
```

## Firebase
- Phone auth with OTP
- Requires dev client (not Expo Go)
