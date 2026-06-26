export enum Country {
    SERBIA = 'SERBIA',
    NETHERLANDS = 'NETHERLANDS',
}

export enum City {
    BELGRADE = 'BELGRADE',
    AMSTERDAM = 'AMSTERDAM',
}

export interface Address {
    id: string
    city: City
    country: Country
    street: string
    addressNumber?: string | null
    postcode?: string | null
}
