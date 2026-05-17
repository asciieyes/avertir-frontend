import * as Sentry from '@sentry/react-native'
import { registerRootComponent } from 'expo'
import {
    configureLogging,
    ConsoleLoggingChannel,
    LoggingConfig,
    LogLevel,
    SentryLoggingChannel,
} from '@/shared/logging'
import { initializeI18n } from '@/app/modules/i18n'
import App from './App'

async function initializeApp() {
    const baseLoggingConfig: LoggingConfig = {
        level: process.env.EXPO_PUBLIC_LOG_LEVEL
            ? LogLevel[process.env.EXPO_PUBLIC_LOG_LEVEL as keyof typeof LogLevel]
            : LogLevel.WARNING,
        loggingChannels: [new ConsoleLoggingChannel()],
    }

    if (process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === 'true') {
        configureLogging(baseLoggingConfig)

        await initializeI18n()

        // registerRootComponent calls AppRegistry.registerComponent('main', () => App);
        // It also ensures that whether you load the app in Expo Go or in a native build,
        // the environment is set up appropriately
        registerRootComponent((await import('../../.rnstorybook')).default)
    } else {
        Sentry.init({
            dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
            sendDefaultPii: true,
            tracesSampleRate: Number(
                process.env.EXPO_PUBLIC_SENTRY_TRACES_SAMPLE_RATE,
            ), // TODO: Env validation, proper parsing and typing
            enableLogs: true,
            profilesSampleRate: Number(
                process.env.EXPO_PUBLIC_SENTRY_PROFILES_SAMPLE_RATE,
            ),
        })

        configureLogging({
            ...baseLoggingConfig,
            loggingChannels: [
                ...baseLoggingConfig.loggingChannels,
                new SentryLoggingChannel(),
            ],
        })

        await initializeI18n()

        registerRootComponent(Sentry.wrap(App))
    }
}

initializeApp()
