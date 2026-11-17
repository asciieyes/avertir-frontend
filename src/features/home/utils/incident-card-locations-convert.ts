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
    index: number,
): IncidentCardLocation {
    return {
        key: String(index),
        title: location.streets || location.district || '---',
        district: location.district,
    }
}
