import { AppSelectOptionItem } from '@/ui-kit/AppSelect'

import { DISTRICTS_BY_CITY } from '../../../core/address/constants'
import { City, District, DISTRICTS } from '../../../core/address/types'

const DISTRICT_LABELS: Record<District, string> = {
    [DISTRICTS.BELGRADE_STARI_GRAD]: 'Stari grad',
    [DISTRICTS.BELGRADE_SAVSKI_VENAC]: 'Savski venac',
    [DISTRICTS.BELGRADE_VRACAR]: 'Vračar',
    [DISTRICTS.BELGRADE_NOVI_BEOGRAD]: 'Novi Beograd',
    [DISTRICTS.BELGRADE_CUKARICA]: 'Čukarica',
    [DISTRICTS.BELGRADE_RAKOVICA]: 'Rakovica',
    [DISTRICTS.BELGRADE_VOZDOVAC]: 'Voždovac',
    [DISTRICTS.BELGRADE_ZVEZDARA]: 'Zvezdara',
    [DISTRICTS.BELGRADE_ZEMUN]: 'Zemun',
    [DISTRICTS.BELGRADE_PALILULA]: 'Palilula',
    [DISTRICTS.BELGRADE_SURCIN]: 'Surčin',
    [DISTRICTS.BELGRADE_OBRENOVAC]: 'Obrenovac',
    [DISTRICTS.BELGRADE_BARAJEVO]: 'Barajevo',
    [DISTRICTS.BELGRADE_SOPOT]: 'Sopot',
    [DISTRICTS.BELGRADE_GROCKA]: 'Grocka',
    [DISTRICTS.BELGRADE_LAZAREVAC]: 'Lazarevac',
    [DISTRICTS.BELGRADE_MLADENOVAC]: 'Mladenovac',
    [DISTRICTS.AMSTERDAM_AMSTERDAM_ZUID]: 'Amsterdam-Zuid',
}

export function useDistrictSelectOptions(
    city: City,
): AppSelectOptionItem<District>[] {
    return DISTRICTS_BY_CITY[city].map(district => ({
        value: district,
        label: DISTRICT_LABELS[district],
    }))
}
