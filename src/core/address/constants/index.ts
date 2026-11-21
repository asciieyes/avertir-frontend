import { CITIES, City, COUNTRIES, Country, District, DISTRICTS } from './types'

export const COUNTRY_BY_CITY: Record<City, Country> = {
    [CITIES.BELGRADE]: COUNTRIES.SERBIA,
    [CITIES.AMSTERDAM]: COUNTRIES.NETHERLANDS,
}

export const DISTRICTS_BY_CITY: Record<City, District[]> = {
    [CITIES.BELGRADE]: [
        DISTRICTS.BELGRADE_STARI_GRAD,
        DISTRICTS.BELGRADE_SAVSKI_VENAC,
        DISTRICTS.BELGRADE_VRACAR,
        DISTRICTS.BELGRADE_NOVI_BEOGRAD,
        DISTRICTS.BELGRADE_CUKARICA,
        DISTRICTS.BELGRADE_RAKOVICA,
        DISTRICTS.BELGRADE_VOZDOVAC,
        DISTRICTS.BELGRADE_ZVEZDARA,
        DISTRICTS.BELGRADE_ZEMUN,
        DISTRICTS.BELGRADE_PALILULA,
        DISTRICTS.BELGRADE_SURCIN,
        DISTRICTS.BELGRADE_OBRENOVAC,
        DISTRICTS.BELGRADE_BARAJEVO,
        DISTRICTS.BELGRADE_SOPOT,
        DISTRICTS.BELGRADE_GROCKA,
        DISTRICTS.BELGRADE_LAZAREVAC,
        DISTRICTS.BELGRADE_MLADENOVAC,
    ],
    [CITIES.AMSTERDAM]: [DISTRICTS.AMSTERDAM_AMSTERDAM_ZUID],
}

export const DISTRICT_NEIGHBORHOODS: Partial<Record<District, string[]>> = {
    [DISTRICTS.BELGRADE_STARI_GRAD]: ['Dorćol', 'Skadarlija', 'Kosančićev venac'],
    [DISTRICTS.BELGRADE_SAVSKI_VENAC]: ['Dedinje', 'Senjak', 'Savamala'],
    [DISTRICTS.BELGRADE_VRACAR]: ['Čubura', 'Neimar', 'Crveni krst'],
    [DISTRICTS.BELGRADE_NOVI_BEOGRAD]: [
        'Bežanijska kosa',
        'Ledine',
        'Savski blokovi',
    ],
    [DISTRICTS.BELGRADE_CUKARICA]: ['Banovo brdo', 'Žarkovo', 'Železnik'],
    [DISTRICTS.BELGRADE_RAKOVICA]: ['Miljakovac', 'Vidikovac', 'Kneževac'],
    [DISTRICTS.BELGRADE_VOZDOVAC]: ['Banjica', 'Braće Jerković', 'Dušanovac'],
    [DISTRICTS.BELGRADE_ZVEZDARA]: ['Mirijevo', 'Konjarnik', 'Lion'],
    [DISTRICTS.BELGRADE_ZEMUN]: ['Batajnica', 'Gornji grad', 'Altina'],
    [DISTRICTS.BELGRADE_PALILULA]: ['Karaburma', 'Borča', 'Višnjica'],
}
