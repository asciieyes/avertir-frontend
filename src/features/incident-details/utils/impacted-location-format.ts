import { ImpactedLocation } from '@/core/incidents'

export function formatImpactedLocation({
    district,
    neighborhood,
    streets,
}: ImpactedLocation): string {
    const area = [district, neighborhood].filter(Boolean).join(': ')
    const separator = neighborhood ? ' - ' : ': '

    return [area, streets].filter(Boolean).join(separator)
}
