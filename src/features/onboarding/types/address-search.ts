import { City, District } from '@/core/address'

export interface AddressSearchOptions {
    city: City
    district: District
    neighborhood: string | null
}
