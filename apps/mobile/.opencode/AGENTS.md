# Mobile App Workflow Rules

## Feature Completion Gate
A feature is NOT complete until:
1. Code written + lint passes + typecheck passes
2. Unit tests written and passing
3. Maestro E2E smoke test written and passing
4. User explicitly approves

**Never mark a task as done without all four steps.**

## Maestro E2E Requirements
- Every new screen/flow gets a Maestro test
- Smoke tests cover: auth flow, core user journeys, error states
- Test files in `.maestro/` at repo root
- Use `testID` props on all interactive elements
- Run: `maestro test .maestro/<flow>.yaml`

## Commit Rules
- Run `yarn lint && yarn typecheck && yarn build` before commit
- One logical change per commit
- No secrets, use env vars
- Conventional commits: `feat:`, `fix:`, `chore:`, `refactor:`, `test:`

## Skill Usage
- Always use relevant skills before implementing
- `maestro-testing` for any E2E test work
- `expo-*` skills for any Expo/RN work
- `skill-creator` when creating or improving skills

## MCP Servers
- `expo` — Expo SDK docs, EAS Build, simulator
- `firebase` — Auth users, Firestore
- `supabase` — DB queries, migrations
- `maestro` — E2E test execution
