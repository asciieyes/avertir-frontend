import { CITIES } from '@/core/address'
import { ImpactedLocation } from '@/core/incidents'

import { formatImpactedLocation } from './impacted-location-format'

function makeLocation(overrides: Partial<ImpactedLocation>): ImpactedLocation {
    return { id: 'location-1', city: CITIES.BELGRADE, ...overrides }
}

describe('Incident details / Impacted location format', () => {
    it('formats district, neighborhood and streets', () => {
        const location = makeLocation({
            district: 'Rakovica',
            neighborhood: 'Naselje Dučina',
            streets: 'Bunarska: 2, 4',
        })

        expect(formatImpactedLocation(location)).toBe(
            'Rakovica: Naselje Dučina - Bunarska: 2, 4',
        )
    })

    it('formats district and streets without neighborhood', () => {
        const location = makeLocation({ district: 'Rakovica', streets: 'Bunarska 2' })

        expect(formatImpactedLocation(location)).toBe('Rakovica: Bunarska 2')
    })

    it('formats neighborhood and streets without district', () => {
        const location = makeLocation({
            neighborhood: 'Naselje Dučina',
            streets: 'Bunarska 2',
        })

        expect(formatImpactedLocation(location)).toBe('Naselje Dučina - Bunarska 2')
    })

    it('formats district and neighborhood without streets', () => {
        const location = makeLocation({
            district: 'Rakovica',
            neighborhood: 'Naselje Dučina',
            streets: null,
        })

        expect(formatImpactedLocation(location)).toBe('Rakovica: Naselje Dučina')
    })

    it('formats streets only', () => {
        const location = makeLocation({ streets: 'Bunarska 2' })

        expect(formatImpactedLocation(location)).toBe('Bunarska 2')
    })

    it('returns empty string when nothing is known', () => {
        expect(formatImpactedLocation(makeLocation({}))).toBe('')
    })
})
