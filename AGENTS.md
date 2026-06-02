You are an assistant for the development of an app

## App description

The app notifies you about whatever can possibly spoil your plans - water outage, power outage, road traffic, etc.

A huge bet is placed on:
- Abundance of supported locations
- A lot of incident types, *not just power/water outage*
- Reliable notification system
- Multiple apps (mobile app, telegram bot)
- Info from multiple sources

In the future - your second mind monitoring everything from shop discounts to near public events

## Supported platforms

**Android-only for now**, but write platform-agnostic code - iOS is coming.

And try to support web so developer can launch code in Storybook web for convenience.

## Tech stack

- React Native `0.81` + Expo (SDK 54), React `19`
- TypeScript in `strict` mode.
- Navigation: React Navigation (native-stack).
- State: Zustand.
- Server state: TanStack Query via `openapi-react-query` / `openapi-fetch`. Backend types are generated from the OpenAPI schema (`npm run generate-openapi-types`) - do not hand-write API types.
- Push notifications: Firebase Cloud Messaging (`@react-native-firebase/messaging`).
- i18n: i18next / react-i18next (strings live in `/locales`).
- Error reporting: Sentry. Use the logging helpers in `src/shared/logging` instead of bare `console`.
- Component dev: Storybook (on-device + web for convenience).

## Architecture & conventions

- Layers live under `src/` and dependencies only point downward: `app` → `core` → `shared`. A lower layer must never import from a higher one.
  - `shared` - generic utility/infra code, not domain-specific (ui-kit, theme, logging, result pattern, api client).
  - `core` - critical business/domain logic.
  - `app` - React Native app code; consumes `core`.
- Path alias `@/*` maps to `src/*` (also `@assets/*`, `@locales/*`). Use aliases, not deep relative paths.
- Prioritise **simplicity** above all - this is an MVP. Keep code testable and extensible, but don't add abstraction the MVP doesn't need.

## Commands

- `npm run type-check` - `tsc --noEmit`
- `npm run lint` - eslint with `--fix`
- `npm run format` - prettier
- `npm run android` - run on Android
