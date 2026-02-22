import { City } from "@/lib/frontend-api-client"

export interface AppLocale {
    translation: {
        welcomePage: {
            welcomeHeading: string
            selectCityText: string
        },

        cities: Record<City, string>
    }
}

export type AppLanguage = 'en'
