import { Address } from '@/core/address'
import { ImpactedLocation, Incident } from '@/core/incidents'

export interface DetailedIncident extends Incident {
    impactedLocations: ImpactedLocation[]
    impactedAddresses: Address[]
}
