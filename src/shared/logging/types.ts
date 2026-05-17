export type LoggingAttributes = Record<string, unknown>

/**
 * Also known as tags (e.g. in Sentry)
 */
export type LoggingSearchableAttributes = Record<string, string | boolean | number>

export interface LoggingChannel {
    logDebug(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes>,
    ): void
    logInfo(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes>,
    ): void
    logWarning(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes>,
    ): void
    logError(
        loggerName: string,
        message: string,
        attributes: Partial<LoggingAttributes>,
    ): void
}

export enum LogLevel {
    DEBUG = 0,
    INFO = 1,
    WARNING = 2,
    ERROR = 3,
}
