import { useMemo } from 'react'

import { AppSelectOptionItem } from '@/ui-kit/AppSelect'

import { DISTRICT_NEIGHBORHOODS } from './constants'
import { District } from './types'

export function useNeighborhoodSelectOptions(
    district: District | null,
): AppSelectOptionItem[] {
    return useMemo(() => {
        const neighborhoods = district ? DISTRICT_NEIGHBORHOODS[district] : undefined

        return (neighborhoods ?? []).map(neighborhood => ({
            value: neighborhood,
            label: neighborhood,
        }))
    }, [district])
}
