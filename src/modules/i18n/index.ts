import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from '../../../locales/en.json'
import { AppLanguage, AppLocale } from './types'

const locales = {
    en,
} satisfies Record<AppLanguage, AppLocale>

export function initializeI18n() {
    return i18next.use(initReactI18next).init({
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false, // react already saves from xss
        },
        resources: locales,
    })
}

export { AppLanguage, AppLocale }
