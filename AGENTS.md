This a mobile app that notifies you about whatever can possibly spoil your plans - water outage, power outage, road traffic, etc.

A huge bet is placed on:

- It's international: abundance of supported locations, multiple languages
- A lot of incident types, _not just power/water outage_
- Reliable notification system
- Info from multiple sources

Current state: MVP

## Supported platforms

**Android-only for now**, but write platform-agnostic code - iOS is coming.

And try to support web so developer can launch code in Storybook web for convenience.

## Tech stack

- React Native + Expo
- Navigation: React Navigation (native-stack)
- State: Zustand
- Server state: TanStack Query via `openapi-react-query` / `openapi-fetch`. Backend types are generated from the OpenAPI schema (`npm run generate-openapi-types`, output in `src/core/api/types`) - do not hand-write API types
- Push notifications: Firebase Cloud Messaging (`@react-native-firebase/messaging`).
- i18n: i18next / react-i18next (strings live in `/locales`).
- Error reporting: Sentry. Use the logging helpers in `src/shared/logging` instead of bare `console`.
- Storybook (on-device + web for convenience).

## Architecture & conventions

Dependencies only point downward: `app` → `features` → `core` → `shared` / `ui-kit`. A lower layer must never import from a higher one.

- `/app` - App configuration and integration of features: entry point, providers, navigation, root layout.
    - `/pages` - Navigators assembled from feature pages.
- `/features` - Isolated app features. **A feature must never import another feature**.
    - **Example**: Onboarding, Settings, Push token refresh.
- `/core` - Critical reusable code (e.g. API client, storage, i18n, incidents). Core folders may import each other, but be cautious of circular imports.
    - **Example**: Incident types and time formatting, push notifications types and utils.
- `/ui-kit` - Generic UI components, theme and design tokens.
- `/shared` - Utilities/infrastructure modules unrelated to the business logic.
    - **Example**: Logging, generic storage, page names, result pattern, React Native `useStyles` utility.

Path alias `@/*` maps to `src/*` (also `@assets/*`, `@locales/*`). Use aliases and absolute paths, reserve relative path for module internals.

Prioritise **simplicity** above all - this is an MVP. Keep code testable and extensible, but don't add abstraction the MVP doesn't need.

### Components VS views

Components stored in `/components` folders are **dumb components**. They are **pure**: accept data, render UI and emit events, no side effects and
hooking into external systems.

`/views` - Smart components. They are allowed to load data and access external systems like stores.
**Pages** (`/pages`) are also considered views.
