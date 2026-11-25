import { Address } from '@/core/address'
import { ImpactedLocation } from '@/core/incidents'

import { IncidentCardLocation } from '../components/IncidentCard'

export function convertAddressToCardLocation(address: Address): IncidentCardLocation {
    return {
        key: address.id,
        title: address.street,
        district: address.district,
    }
}

export function convertImpactedLocationToCardLocation(
    location: ImpactedLocation,
): IncidentCardLocation {
    return {
        key: String(location.id),
        title:
            location.streets || location.neighborhood || location.district || '---',
        district: location.district,
    }
}
