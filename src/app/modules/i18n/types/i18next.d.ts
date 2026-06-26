import 'i18next'
import { Locale } from '@/core/i18n'

declare module 'i18next' {
    interface CustomTypeOptions {
        resources: Locale
    }
}
