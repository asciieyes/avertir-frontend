import { City } from '@/core/address'
import { IncidentDateLabelType, IncidentType } from '@/core/incidents'

interface NotificationMockupLocale {
    title: string
    description: string
    timestamp: string
}

export interface Locale {
    translation: {
        onboarding: {
            welcomePage: {
                heading: string
                description: string
                notificationsMockup: {
                    waterOutage: NotificationMockupLocale
                    powerOutage: NotificationMockupLocale
                }
            }

            addressSetupPage: {
                heading: string
                districtPlaceholder: string
                neighborhoodPlaceholder: string
                neighborhoodFieldDescription: string
                addressSelectPlaceholder: string
                addressSelectPlaceholderDistrictRequired: string
                addressSearchInputPlaceholder: string
                addressSearchError: string
                addressSearchEmpty: string
                addButton: string
                removeAddressButton: string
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
            relatedIncidents: {
                heading: string
            }
        }

        cities: Record<City, string>

        incidentDateLabels: Record<
            Exclude<IncidentDateLabelType, 'PLAIN_DATE'>,
            string
        >

        incidentCard: {
            timeUntil: string
        }

        incidentDetails: {
            errorPlaceholder: string
            header: {
                back: string
                headings: Record<IncidentType, string>
                location: string
            }
            description: Record<IncidentType, string>
            wholeDistrictDescription: Record<IncidentType, string>
        }
    }
}

/**
 * Must match the {@link https://en.wikipedia.org/wiki/IETF_language_tag#List_of_common_primary_language_subtags IETF language tag standard}
 */
export type Language = 'en-US'
