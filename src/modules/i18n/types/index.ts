import { City } from '@/lib/frontend-api-client'

export interface AppLocale {
    translation: {
        onboarding: {
            welcomePage: {
                welcomeHeading: string
                selectCityText: string
            }

            addressSetupPage: {
                heading: string
                searchInputPlaceholder: string
            }
        }

        cities: Record<City, string>
    }
}

export type AppLanguage = 'en'
