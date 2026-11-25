import { CITIES, COUNTRIES } from '@/core/address'

import {
    convertAddressToCardLocation,
    convertImpactedLocationToCardLocation,
} from './incident-card-locations-convert'

describe('Home / Incident card locations', () => {
    it('converts address to card location', () => {
        const cardLocation = convertAddressToCardLocation({
            id: 'address-1',
            city: CITIES.BELGRADE,
            country: COUNTRIES.SERBIA,
            district: 'Stari Grad',
            neighborhood: 'Dorćol',
            street: 'Trg Nikole Pašića',
            addressNumber: '7',
        })

        expect(cardLocation).toEqual({
            key: 'address-1',
            title: 'Trg Nikole Pašića',
            district: 'Stari Grad',
        })
    })

    it('uses streets as impacted location title, excluding neighborhood', () => {
        const cardLocation = convertImpactedLocationToCardLocation({
            id: 1,
            city: CITIES.BELGRADE,
            district: 'Rakovica',
            neighborhood: 'Naselje Dučina',
            streets: 'Bunarska: 2, 4',
        })

        expect(cardLocation).toEqual({
            key: '1',
            title: 'Bunarska: 2, 4',
            district: 'Rakovica',
        })
    })

    it('falls back to neighborhood when streets are missing', () => {
        const cardLocation = convertImpactedLocationToCardLocation({
            id: 2,
            city: CITIES.BELGRADE,
            district: 'Voždovac',
            neighborhood: 'Banjica',
            streets: null,
        })

        expect(cardLocation.title).toBe('Banjica')
    })

    it('falls back to district when neighborhood and streets are missing', () => {
        const cardLocation = convertImpactedLocationToCardLocation({
            id: 2,
            city: CITIES.BELGRADE,
            district: 'Voždovac',
            streets: null,
        })

        expect(cardLocation.title).toBe('Voždovac')
    })

    it('falls back to placeholder when streets and district are missing', () => {
        const cardLocation = convertImpactedLocationToCardLocation({
            id: 3,
            city: CITIES.AMSTERDAM,
        })

        expect(cardLocation).toEqual({
            key: '3',
            title: '---',
            district: undefined,
        })
    })
})
