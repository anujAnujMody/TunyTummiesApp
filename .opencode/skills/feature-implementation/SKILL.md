---
name: feature-implementation
description: Use when the user provides a feature name, description, or screenshots to implement. Orchestrates end-to-end development: Planning (writing-plans), TDD (Jest + Maestro), Implementation (UI/Logic/API/DB), and Verification. Enforces Tiny Tummies architecture (Zustand, Expo Router, Design Tokens). Creates branch `am/feat/<name>`. Never pushes without approval.
---

# Feature Implementation Skill

Orchestrates end-to-end feature development for Tiny Tummies.

## Workflow

### Phase 1: Context & Planning
1.  **Load Context:** Read `AGENTS.md` files, `opencode.json`, and relevant existing code.
2.  **Invoke `writing-plans`:**
    -   Input: Feature description/screenshots.
    -   Output: Technical plan (file structure, components, data flow, DB schema, tests).
3.  **Approval:** Present plan. **STOP** and wait for user approval.

### Phase 2: Setup
1.  **Invoke `git-workflow-and-versioning`:**
    -   Ask user for base branch (default: `main`).
    -   Create branch: `am/feat/<feature-name>`.
2.  **Invoke `test-driven-development`:**
    -   Create Jest unit tests for new logic/hooks.
    -   Create Maestro E2E flow for the new user journey.
    -   **STOP** and show test structure. Wait for confirmation.

### Phase 3: Implementation
1.  **Database:** Create Supabase migration (if needed).
2.  **Shared:** Update types/tokens in `packages/shared`.
3.  **Invoke `building-native-ui`:** Implement screens, components, Zustand stores.
4.  **Invoke `native-data-fetching`:** Implement API calls/hooks.
5.  **Routing:** Add routes in `app/`.
6.  **Refine:** Ensure all `testID` props are present for E2E.

### Phase 4: Verification
1.  **Invoke `verification-before-completion`:**
    -   Run `yarn lint && yarn typecheck && yarn build`.
    -   Run Jest. Run Maestro smoke test for the new flow.
2.  **Invoke `systematic-debugging`:** If any test fails, debug and fix before proceeding.

### Phase 5: Delivery
1.  **Invoke `code-review-and-quality`:**
    -   Conduct five-axis review of all changes.
    -   Fix any issues found.
2.  **Invoke `git-workflow-and-versioning`:**
    -   Atomic commits.
    -   **NEVER** push without explicit user approval.
3.  **Report:** Summarize changes, test results, and next steps.

## Rules
-   **TDD First:** Tests before implementation.
-   **No PRs:** Direct branch management.
-   **Strict Architecture:** Follow Tiny Tummies conventions.
-   **E2E Required:** Every feature gets a Maestro flow.
