import { Address, City } from '@/core/address'

export const INCIDENT_STATUSES = {
    PRESENT: 'PRESENT',
    REMOVED: 'REMOVED',
} as const

export type IncidentStatus =
    (typeof INCIDENT_STATUSES)[keyof typeof INCIDENT_STATUSES]

export const INCIDENT_TYPES = {
    WATER_OUTAGE: 'WATER_OUTAGE',
    POWER_OUTAGE: 'POWER_OUTAGE',
} as const

export type IncidentType = (typeof INCIDENT_TYPES)[keyof typeof INCIDENT_TYPES]

export interface Incident {
    id: string
    type: IncidentType

    /** UTC start date of the incident (ISO string) */
    startDate: string

    /** End date when the incident will be resolved, as a UTC ISO string */
    endDate?: string | null

    provider: string
    status: IncidentStatus
}

export interface DetailedIncident extends Incident {
    impactedAddresses: Address[]
}

export interface ImpactedLocation {
    city: City
    district?: string | null
    neighborhood?: string | null
    streets?: string | null
}

export interface RelatedIncident extends Incident {
    impactedLocations: ImpactedLocation[]
}
