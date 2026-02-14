import 'i18next'
import { AppLocale } from './index.ts'

declare module 'i18next' {
    interface CustomTypeOptions {
        resources: AppLocale
    }
}
