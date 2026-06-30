export const COUNTRIES = {
    SERBIA: 'SERBIA',
    NETHERLANDS: 'NETHERLANDS',
} as const

export type Country = keyof typeof COUNTRIES

export const CITIES = {
    BELGRADE: 'BELGRADE',
    AMSTERDAM: 'AMSTERDAM',
} as const

export type City = keyof typeof CITIES

export interface Address {
    id: string
    city: City
    country: Country
    street: string
    addressNumber?: string | null
    postcode?: string | null
}
