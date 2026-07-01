export type LoggingAttributes = Record<string, unknown>

/**
 * "Tag" represents a structured log data that is searchable in observability system (e.g. Sentry)
 */
export type LoggingTagValue = string | boolean | number

export type LoggingTags = Record<string, LoggingTagValue>

export interface LoggingChannel {
    setContext?(key: string, value: LoggingAttributes): void

    setTag?(key: string, value: LoggingTagValue): void

    logDebug(
        loggerName: string,
        message: string,
        attributes?: Partial<LoggingAttributes>,
    ): void

    logInfo(
        loggerName: string,
        message: string,
        attributes?: Partial<LoggingAttributes>,
    ): void

    logWarning(
        loggerName: string,
        message: string,
        attributes?: Partial<LoggingAttributes>,
        tags?: Partial<LoggingTags>,
    ): void

    logError(
        loggerName: string,
        message: string,
        attributes?: Partial<LoggingAttributes>,
        tags?: Partial<LoggingTags>,
    ): void
}

export enum LogLevel {
    DEBUG = 0,
    INFO = 1,
    WARNING = 2,
    ERROR = 3,
}
