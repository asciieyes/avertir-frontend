import 'i18next'
import { AppLanguage, AppLocale } from './index.ts'

declare module 'i18next' {
    interface CustomTypeOptions {
        resources: AppLocale
    }
}
