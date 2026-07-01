import * as Sentry from '@sentry/react-native'
import {
    LoggingAttributes,
    LoggingChannel,
    LoggingTags,
    LoggingTagValue,
} from '../types'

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
        tags: Partial<LoggingTags> = {},
    ): void {
        Sentry.captureMessage(message, {
            extra: this.constructAttributes(loggerName, attributes),
            tags: { ...tags, logger: loggerName },
            level: 'warning',
        })
    }

    logError(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes> = {},
        tags: Partial<LoggingTags> = {},
    ): void {
        Sentry.captureMessage(message, {
            extra: this.constructAttributes(loggerName, attributes),
            tags: { ...tags, logger: loggerName },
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
