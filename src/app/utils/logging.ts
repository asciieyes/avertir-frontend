import { Logger } from '@/shared/logging'
import { TimezoneName } from '@/shared/types'
import { AppLanguage } from '@/app/modules/i18n'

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
