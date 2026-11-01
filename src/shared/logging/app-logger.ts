import { Logger } from './logger'
import { TimezoneName } from '@/shared/utils/timezone'

export type AppLoggingAttributes = Partial<{
    queryError: unknown
    queryKey: string
    mutationError: unknown
    mutationKey: string

    timezone: TimezoneName

    userId: number

    language: string
}>

export type AppLoggingTags = Partial<{
    timezone: TimezoneName
    language: string
    userId: number
    statusCode: number
}>

export const AppLogger = Logger<AppLoggingAttributes, AppLoggingTags>
