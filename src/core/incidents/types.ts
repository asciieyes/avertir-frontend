import { Address, City } from '@/core/address'

export enum IncidentStatus {
    ONGOING = 'ONGOING',
    RESOLVED = 'RESOLVED',
}

export enum IncidentType {
    WATER_OUTAGE = 'WATER_OUTAGE',
    POWER_OUTAGE = 'POWER_OUTAGE',
}

export interface Incident {
    id: string
    type: IncidentType

    /** UTC start date of the incident (ISO string) */
    startDate: string

    /** End date when the incident will be resolved, as a UTC ISO string */
    endDate?: string | null

    dataSourceUrl: string
    status: IncidentStatus
    impactedCity: City
}

export interface DetailedIncident extends Incident {
    impactedAddresses: Address[]
}
