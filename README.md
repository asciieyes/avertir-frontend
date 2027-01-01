# Mobile app for Avertir

App that notifies you whenever there is a power outage, water outage or any other incident
that can spoil your day

<code>[[ Get the app ]](https://avertir.anoie.net)</code>

<img width="480" height="1067" alt="App demo GIF" src="https://github.com/user-attachments/assets/5f920832-6eb8-42f8-be3e-9716547ac745" />

## Resources

- React SVG tool: https://react-svgr.com/playground/?native=true&typescript=true (TODO: automate)

## Conventions

- [Development flow (how Git is done here)](./docs/DEVELOPMENT-FLOW.md)
- [Release flow](./docs/RELEASES.md)

### Architecture

Codebase is split in layers. A lower layer must never import from a higher one:

- `/app` - App configuration and integration of features: entry point, providers, navigation, root layout
- `/features` - Isolated app features. A feature *must not import another feature*
    - **Example**: Onboarding, Settings, Push token refresh
- `/core` - Critical reusable code (e.g. i18n, incidents). Core folders may import each other, but be cautious of circular imports
    - **Example**: Incident types and time formatting, push notifications types and utils
- `/ui-kit` - Generic UI components, theme and design tokens
- `/shared` - Utilities/infrastructure modules unrelated to the business logic
    - **Example**: Logging, result pattern, React Native `useStyles` utility


