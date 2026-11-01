import 'i18next'
import { Locale } from './types'

declare module 'i18next' {
    interface CustomTypeOptions {
        resources: Locale
    }
}
