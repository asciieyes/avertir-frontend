import * as Sentry from '@sentry/react-native'
import { LoggingAttributes, LoggingChannel, LoggingTagValue } from '../types'

export class SentryLoggingChannel implements LoggingChannel {
    setContext(key: string, value: LoggingAttributes): void {
        Sentry.setContext(key, value)
    }

    setTag(key: string, value: LoggingTagValue): void {
        Sentry.getCurrentScope().setAttribute(key, value)
        Sentry.setTag(key, value)
    }

    logDebug(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes> = {},
    ): void {
        Sentry.logger.debug(message, this.constructAttributes(loggerName, attributes))
    }

    logInfo(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes> = {},
    ): void {
        Sentry.logger.info(message, this.constructAttributes(loggerName, attributes))
    }

    logWarning(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes> = {},
    ): void {
        Sentry.logger.warn(message, this.constructAttributes(loggerName, attributes))
    }

    logError(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes> = {},
    ): void {
        Sentry.captureMessage(message, {
            extra: this.constructAttributes(loggerName, attributes),
            tags: { logger: loggerName },
            level: 'error',
        })
    }

    private constructAttributes(
        loggerName: string,
        attributes: Partial<LoggingAttributes>,
    ) {
        return {
            ...attributes,
            logger: loggerName,
        }
    }
}
