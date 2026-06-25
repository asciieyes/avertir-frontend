You are an assistant for the development of an app

## App description

This a mobile app that notifies you about whatever can possibly spoil your plans - water outage, power outage, road traffic, etc.

A huge bet is placed on:

- It's international: abundance of supported locations, multiple languages
- A lot of incident types, _not just power/water outage_
- Reliable notification system
- Info from multiple sources

In the future - your second mind monitoring everything from shop discounts to near public events.

Current state: MVP

## Supported platforms

**Android-only for now**, but write platform-agnostic code - iOS is coming.

And try to support web so developer can launch code in Storybook web for convenience.

## Tech stack

- React Native + Expo
- Navigation: React Navigation (native-stack)
- State: Zustand
- Server state: TanStack Query via `openapi-react-query` / `openapi-fetch`. Backend types are generated from the OpenAPI schema (`npm run generate-openapi-types`) - do not hand-write API types
- Push notifications: Firebase Cloud Messaging (`@react-native-firebase/messaging`).
- i18n: i18next / react-i18next (strings live in `/locales`).
- Error reporting: Sentry. Use the logging helpers in `src/shared/logging` instead of bare `console`.
- Storybook (on-device + web for convenience).

## Architecture & conventions

- Layers live under `src/` and dependencies only point downward: `app` → `core` → `shared`. A lower layer must never import from a higher one.
    - `shared` - generic utility/infra code, not domain-specific (ui-kit, theme, logging, result pattern, api client).
    - `core` - critical business/domain logic modules.
    - `app` - React Native app code; consumes `core`.
        - `/modules` - Features
- Path alias `@/*` maps to `src/*` (also `@assets/*`, `@locales/*`). Use aliases, reserve relative path for module internals.
- Prioritise **simplicity** above all - this is an MVP. Keep code testable and extensible, but don't add abstraction the MVP doesn't need.

## Architecture & conventions \*\*

Layers live under `src/` and dependencies only point downward: `app` → `core` → `shared`. A lower layer must never import from a higher one.

- `/shared` - Utilities/infrastructure modules unrelated to the business logic
    - **Example**: UI-kit, React Native `useStyles` utility
- `/core` - Independent critical business logic modules
    - **Example**: API data parsing, addresses filtering logic
- `/app` - Mobile app code
    - `/modules` - List of modules that represent isolated app features
        - **Example**: App onboarding, Internationalization

Path alias `@/*` maps to `src/*` (also `@assets/*`, `@locales/*`). Use aliases and absolute paths, reserve relative path for module internals.

Prioritise **simplicity** above all - this is an MVP. Keep code testable and extensible, but don't add abstraction the MVP doesn't need.

### App module structure

- `/app/modules/example`
    - `/stores` - Zustand stores
    - `/components` - Dumb components. They are **pure**: accept data, render UI and emit events, no side effects
    - `/views` - Smart components. They are allowed to load data and access other external systems
    - `/pages` - Same as **views**, but represent complete app pages
