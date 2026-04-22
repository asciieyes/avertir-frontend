import 'i18next'
import { AppLocale } from './index.js'

declare module 'i18next' {
    interface CustomTypeOptions {
        resources: AppLocale
    }
}
