import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from '../locales/en.json'

interface AppLocale {
    translation: {
        welcomePage: {
            welcomeHeading: string
            selectLocationsText: string
        }
    }
}

export type AppLanguage = 'en'

const locales = {
    en,
} satisfies Record<AppLanguage, AppLocale>

export function initializeI18n() {
    return i18next.use(initReactI18next).init({
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false, // react already safes from xss
        },
        resources: locales,
    })
}
