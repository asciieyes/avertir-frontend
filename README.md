# Mobile app for outage notification platform

App that notifies you whenever there is a power outage, water outage or any other incident
that can spoil your day

## Architecture

- `/shared` - Utilities/infrastructure code unrelated to the business logic
    - **Example**: UI-kit, React Native `useStyles` utility
- `/core` - Independent project logic. Does not depend on the app itself
    - **Example**: API data parsing, addresses filtering logic
- `/app` - Web/mobile app code
    - `/modules` - List of modules that represent app features
        - **Example**: App onboarding, Internationalization

### App module structure

- `/app/modules/example`
    - `/stores` - Zustand stores
    - `/components` - Dumb components. They are **pure**: accept data, render UI and emit events, no side effects
    - `/views` - Smart components. They are allowed to load data and access other external systems
    - `/pages` - Same as **views**, but represent complete app pages

## Resources

- React SVG tool: https://react-svgr.com/playground/?native=true&typescript=true (TODO: automate)
