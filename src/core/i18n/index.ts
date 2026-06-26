import enUS from '@locales/en-US.json'
import { Language, Locale } from './types'

export const LOCALES = {
    'en-US': enUS,
} satisfies Record<Language, Locale>

export { Language, Locale }
