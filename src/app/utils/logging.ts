import { Language } from '@/core/i18n'
import { Logger } from '@/shared/logging'
import { TimezoneName } from '@/shared/utils/timezone'

export type AppLoggingAttributes = Partial<{
    queryError: unknown
    queryKey: string
    mutationError: unknown
    mutationKey: string

    timezone: TimezoneName

    userId: number

    language: Language
}>

export type AppLoggingTags = Partial<{
    timezone: TimezoneName
    language: Language
    userId: number
    statusCode: number
}>

export const AppLogger = Logger<AppLoggingAttributes, AppLoggingTags>
