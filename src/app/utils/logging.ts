import { Logger } from '@/shared/logging'
import { AppLanguage } from '@/app/modules/i18n'
import { TimezoneName } from '@/shared/utils/timezone'

export type AppLoggingAttributes = Partial<{
    queryError: unknown
    queryKey: string
    mutationError: unknown
    mutationKey: string

    timezone: TimezoneName

    userId: number

    language: AppLanguage
}>

export type AppLoggingTags = Partial<{
    timezone: TimezoneName
    language: AppLanguage
}>

export const AppLogger = Logger<AppLoggingAttributes, AppLoggingTags>
