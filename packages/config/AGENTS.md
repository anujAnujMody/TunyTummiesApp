# Tiny Tummies - Config Package

Shared ESLint, TypeScript, and Jest configurations.

## Contents
- `eslint/` — ESLint presets for React Native, TypeScript
- `typescript/` — Base tsconfig presets
- `jest/` — Jest preset for React Native testing

## Conventions
- Presets consumed via `extends` in app/package configs
- Config-only — no runtime code
- When updating a preset, test against all consuming packages
