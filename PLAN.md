# Tiny Tummies v1 Plan

## Stack
- **Frontend:** Expo SDK 55, React Native 0.83, React 19.2, TypeScript, Zustand, StyleSheet
- **Auth:** Firebase Auth (Phone OTP + Google OAuth)
- **Database:** Supabase PostgreSQL
- **Backend:** Supabase Edge Functions (Deno)
- **Payments:** Razorpay WebView checkout
- **Push:** Expo Push API
- **Monitoring:** Firebase Crashlytics + Sentry
- **Repo:** pnpm workspaces + Turborepo monorepo

## Monorepo Structure
```
tiny-tummies/
├── apps/mobile/              # Expo app (parent + admin RBAC)
├── packages/shared/          # Types, API clients, constants
├── packages/config/          # ESLint, TS, shared configs
├── turbo.json
└── pnpm-workspace.yaml
```

## Database Tables
- `profiles` (users, role, referral_code)
- `kids` (children, linked to parent + school)
- `schools` (approved schools)
- `school_requests` (pending approvals)
- `meal_plans` (subscription tiers, admin editable)
- `subscriptions` (parent subscriptions, Razorpay linkage)
- `orders` (daily deliveries)
- `skip_requests` (meal skips, deadline enforced)
- `skip_deadline_config` (hours before cutoff, admin editable)
- `push_tokens` (Expo tokens)
- `notifications` (notification log)
- `notification_prefs` (user toggles)
- `referrals` (referral tracking, rewards)
- `referral_codes` (unique codes per parent)

## Edge Functions
- `sync-user` — Firebase → Supabase sync
- `razorpay-webhook` — payment status
- `send-push` — push delivery
- `notify-admin` — parent action alerts
- `notify-parents` — admin broadcast
- `approve-school` — school approval + referral trigger
- `skip-meal` — skip request + deadline check
- `check-referral` — validate referral, process reward
- `apply-discount` — apply referral credit

## Auth & RBAC
- Firebase Auth: Phone OTP + Google
- Supabase row: `profiles.role` (parent | admin)
- App checks role post-login
- Parent → `(parent)` routes
- Admin → `(admin)` routes
- RLS policies enforce at database level

## Notifications (2-Way)
| Trigger | Direction |
|---|---|
| Skip meal | Parent → Admin |
| Pause subscription | Parent → Admin |
| New school request | System → Admin |
| School approved | Admin → Parent |
| Daily menu published | Admin → All active parents |
| Order delivered | Admin → Parent |
| Payment success/fail | System → Parent |
| Referral completed | System → Referrer |

## Referrals (Built, Feature-Flagged)
- Unique code per parent (e.g., TINA2026)
- Shareable link with `?ref=CODE`
- Reward: ₹100 (new school), ₹50 (new kid at existing school)
- Discount applied to next subscription payment
- Disabled by default, enabled via simple toggle

## Payments
- Razorpay WebView checkout
- No native SDK complexity
- Works in Expo Go for dev
- Webhook updates subscription status

## Push Notifications
- Expo Push API (free)
- Tokens stored in `push_tokens`
- Edge Functions trigger sends
- No FCM/APNs setup needed

## Bug Tracking
- Firebase Crashlytics: native crashes, free
- Sentry: JS errors, performance, 5K free/month

## Costs (v1, 100 Parents)
| Item | Monthly |
|---|---|
| Supabase Free | ₹0 |
| Firebase Auth + Crashlytics | ₹0 |
| Expo Push | ₹0 |
| Sentry Free | ₹0 |
| Razorpay | ~3% of revenue |
| Apple Dev (amortized) | ~₹690 |
| Google Play (amortized) | ~₹175 |
| **Total Fixed** | **~₹865** |

## Timeline
| Phase | Week | Work |
|---|---|---|
| Foundation | 1 | Expo, Firebase Auth, Supabase, navigation |
| Core Parent | 2 | Dashboard, kids, schools, meal plans |
| Payments | 3 | Razorpay WebView, subscriptions, webhooks |
| Admin Panel | 4 | RBAC, admin routes, school approvals, pricing |
| Notifications | 5 | Expo Push, 2-way alerts, skip meal |
| Referrals | 6 | Code generation, link sharing, rewards |
| Polish | 7 | Testing, bug fixes, store submission |

## MCPs for OpenCode
```json
{
  "mcpServers": {
    "expo": { "command": "npx", "args": ["-y", "expo-mcp"] },
    "supabase": { "command": "npx", "args": ["-y", "@supabase/mcp-server-supabase"] },
    "firebase": { "command": "npx", "args": ["-y", "firebase-tools@latest", "mcp", "--only", "auth"] }
  }
}
```
