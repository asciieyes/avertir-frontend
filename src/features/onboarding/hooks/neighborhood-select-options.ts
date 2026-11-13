import { AppSelectOptionItem } from '@/ui-kit/AppSelect'

import { DISTRICT_NEIGHBORHOODS, District } from '@/core/address'

export function useNeighborhoodSelectOptions(
    district: District | null,
): AppSelectOptionItem[] {
    const neighborhoods = district ? DISTRICT_NEIGHBORHOODS[district] : undefined

    return (neighborhoods ?? []).map(neighborhood => ({
        value: neighborhood,
        label: neighborhood,
    }))
}
