import { components } from '@/core/frontend-api-client/v1/types'

/**
 * Domain models for incidents, mirroring the backend data model.
 *
 * The string-literal enums are reused from the generated API types so they
 * stay in sync with the backend schema, but the rest of the model is a clean,
 * camelCase domain shape that the app consumes (decoupled from the raw API).
 */

export type IncidentType = components['schemas']['IncidentType']
export type IncidentStatus = components['schemas']['IncidentStatus']

export interface IncidentAddress {
    id: string
    city: string
    country: string
    street: string
    addressNumber?: string | null
    postcode?: string | null
}

export interface Incident {
    id: string
    type: IncidentType
    /** Start date of the incident, as a UTC ISO string */
    startDate: string
    /** End date when the incident will be resolved, as a UTC ISO string */
    endDate?: string | null
    dataSourceUrl: string
    status: IncidentStatus
    impactedCity: string
    impactedAddresses: IncidentAddress[]
}
