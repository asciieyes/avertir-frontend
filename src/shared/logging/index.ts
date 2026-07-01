import { StringKeyOf } from '@/shared/types'
import { ConsoleLoggingChannel } from './channels/console'
import { SentryLoggingChannel } from './channels/sentry'
import { LoggingAttributes, LoggingChannel, LoggingTags, LogLevel } from './types'
import { formatErrorForLogging } from './utils'

export {
    LogLevel,
    ConsoleLoggingChannel,
    SentryLoggingChannel,
    formatErrorForLogging,
}

export interface LoggingConfig {
    level: LogLevel
    loggingChannels: LoggingChannel[]
}

let loggingConfig: LoggingConfig = {
    level: LogLevel.WARNING,
    loggingChannels: [new ConsoleLoggingChannel()],
}

export function configureLogging(config: LoggingConfig) {
    loggingConfig = config
}

export class Logger<
    TAttributes extends LoggingAttributes,
    TTags extends LoggingTags,
> {
    constructor(private readonly name: string) {}

    setContext(key: string, value: TAttributes) {
        loggingConfig.loggingChannels.forEach(channel =>
            channel.setContext?.(key, value),
        )
    }

    setTag(key: StringKeyOf<TTags>, value: TTags[keyof TTags]) {
        loggingConfig.loggingChannels.forEach(channel => channel.setTag?.(key, value))
    }

    logDebug(message: string, attributes: Partial<TAttributes> = {}): void {
        if (loggingConfig.level <= LogLevel.DEBUG) {
            loggingConfig.loggingChannels.forEach(channel =>
                channel.logDebug(this.name, message, attributes),
            )
        }
    }

    logInfo(message: string, attributes: Partial<TAttributes> = {}): void {
        if (loggingConfig.level <= LogLevel.INFO) {
            loggingConfig.loggingChannels.forEach(channel =>
                channel.logInfo(this.name, message, attributes),
            )
        }
    }

    logWarning(
        message: string,
        attributes: Partial<TAttributes> = {},
        tags: Partial<TTags> = {},
    ): void {
        if (loggingConfig.level <= LogLevel.WARNING) {
            loggingConfig.loggingChannels.forEach(channel =>
                channel.logWarning(this.name, message, attributes, tags),
            )
        }
    }

    logError(
        message: string,
        attributes: Partial<TAttributes> = {},
        tags: Partial<TTags> = {},
    ): void {
        if (loggingConfig.level <= LogLevel.ERROR) {
            loggingConfig.loggingChannels.forEach(channel =>
                channel.logError(this.name, message, attributes, tags),
            )
        }
    }
}
