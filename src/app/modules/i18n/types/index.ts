import { City } from '@/core/address/types'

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
                saveButton: string
                permissionDeniedError: string
                genericError: string
                timezoneError: string
            }
        }

        cities: Record<City, string>

        incidentCard: {
            dateLabelNow: string
            dateLabelToday: string
        }
    }
}

export type AppLanguage = 'en-US'
