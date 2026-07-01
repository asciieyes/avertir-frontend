import { LoggingAttributes, LoggingChannel, LoggingTags } from '../types'

export class ConsoleLoggingChannel implements LoggingChannel {
    logDebug(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes> = {},
    ): void {
        console.debug(`[${loggerName}]`, message, attributes)
    }

    logInfo(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes> = {},
    ): void {
        console.info(`[${loggerName}]`, message, attributes)
    }

    logWarning(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes> = {},
        tags: Partial<LoggingTags> = {},
    ): void {
        console.warn(`[${loggerName}]`, message, {
            ...attributes,
            ...tags,
        })
    }

    logError(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes> = {},
        tags: Partial<LoggingTags> = {},
    ): void {
        console.error(`[${loggerName}]`, message, { ...attributes, ...tags })
    }
}
