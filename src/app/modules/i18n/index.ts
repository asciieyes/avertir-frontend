import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import { LOCALES } from '@/core/i18n'

export function initializeI18n() {
    return i18next.use(initReactI18next).init({
        fallbackLng: 'en-US',
        interpolation: {
            escapeValue: false, // react already saves from xss
        },
        resources: LOCALES,
    })
}
