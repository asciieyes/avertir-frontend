import { registerRootComponent } from 'expo'
import * as Sentry from '@sentry/react-native'
import { captureConsoleIntegration } from '@sentry/core'
import { initializeI18n } from '@/app/modules/i18n'
import App from './App'

async function initializeApp() {
    Sentry.init({
        dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
        sendDefaultPii: true,
        tracesSampleRate: Number(process.env.EXPO_PUBLIC_SENTRY_TRACES_SAMPLE_RATE), // TODO: Env validation and proper parsing
        profilesSampleRate: Number(
            process.env.EXPO_PUBLIC_SENTRY_PROFILES_SAMPLE_RATE,
        ),
        enableLogs: true,
        integrations: [captureConsoleIntegration({ levels: ['error'] })],
    })

    const RootComponent = Sentry.wrap(App)

    await initializeI18n()

    // registerRootComponent calls AppRegistry.registerComponent('main', () => App);
    // It also ensures that whether you load the app in Expo Go or in a native build,
    // the environment is set up appropriately
    if (process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === 'true') {
        registerRootComponent((await import('../../.rnstorybook')).default)
    } else {
        registerRootComponent(RootComponent)
    }
}

initializeApp()
