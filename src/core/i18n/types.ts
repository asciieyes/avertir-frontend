import { City } from '@/core/address/types'

export interface Locale {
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

        pushNotifications: {
            refreshPermissionError: string
            refreshGenericError: string
        }

        homePage: {
            errorPlaceholder: string
            emptyPlaceholder: string
            heading: string
        }

        cities: Record<City, string>

        incidentCard: {
            dateLabelNow: string
            dateLabelToday: string
        }
    }
}

/**
 * Must match the {@link https://en.wikipedia.org/wiki/IETF_language_tag#List_of_common_primary_language_subtags IETF language tag standard}
 */
export type Language = 'en-US'
