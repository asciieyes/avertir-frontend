import type { Meta, StoryObj } from '@storybook/react-native'

import { CITIES } from '@/core/address'
import { ImpactedLocation, INCIDENT_TYPES } from '@/core/incidents'

import { IncidentLocationsPanel } from './index'
import { LONG_UNPARSED_LOCATION, UNPARSED_LOCATION } from './mocks'

const UNPARSED_IMPACTED_LOCATION: ImpactedLocation = {
    id: 'location-unparsed',
    city: CITIES.BELGRADE,
    district: 'Palilula',
    streets: UNPARSED_LOCATION,
}

const LONG_UNPARSED_IMPACTED_LOCATION: ImpactedLocation = {
    id: 'location-long-unparsed',
    city: CITIES.BELGRADE,
    district: 'Sopot',
    streets: LONG_UNPARSED_LOCATION,
}

const meta: Meta<typeof IncidentLocationsPanel> = {
    component: IncidentLocationsPanel,
}

export default meta

type Story = StoryObj<typeof IncidentLocationsPanel>

export const PowerOutageSingleUnparsed: Story = {
    args: {
        incidentType: INCIDENT_TYPES.POWER_OUTAGE,
        locations: [UNPARSED_IMPACTED_LOCATION],
    },
}

export const WaterOutageMultipleUnparsed: Story = {
    args: {
        incidentType: INCIDENT_TYPES.WATER_OUTAGE,
        locations: [
            UNPARSED_IMPACTED_LOCATION,
            {
                id: 'location-vranic',
                city: CITIES.BELGRADE,
                district: 'Barajevo',
                neighborhood: 'Vranić',
                streets: 'Милана Мијаиловића Миће 64, Љубомира Живковића Шпанца 243',
            },
            {
                id: 'location-stari-grad',
                city: CITIES.BELGRADE,
                district: 'Stari Grad',
                streets: 'Кнеза Милоша 12',
            },
        ],
    },
}

export const PowerOutageLongUnparsed: Story = {
    args: {
        incidentType: INCIDENT_TYPES.POWER_OUTAGE,
        locations: [LONG_UNPARSED_IMPACTED_LOCATION],
    },
}

export const WaterOutageLongAndShortUnparsed: Story = {
    args: {
        incidentType: INCIDENT_TYPES.WATER_OUTAGE,
        locations: [LONG_UNPARSED_IMPACTED_LOCATION, UNPARSED_IMPACTED_LOCATION],
    },
}

export const WaterOutageWholeDistrict: Story = {
    args: {
        incidentType: INCIDENT_TYPES.WATER_OUTAGE,
        locations: [
            {
                id: 1,
                city: CITIES.BELGRADE,
                district: 'Lazarevac',
            },
        ],
    },
}

export const WaterOutageWholeNeighborhood: Story = {
    args: {
        incidentType: INCIDENT_TYPES.WATER_OUTAGE,
        locations: [
            {
                id: 1,
                city: CITIES.BELGRADE,
                district: 'Zvezdara',
                neighborhood: 'Mirijevo',
            },
        ],
    },
}

export const WaterOutageMultipleWholeLocations: Story = {
    args: {
        incidentType: INCIDENT_TYPES.WATER_OUTAGE,
        locations: [
            {
                id: 1,
                city: CITIES.BELGRADE,
                district: 'Zvezdara',
            },

            {
                id: 2,
                city: CITIES.BELGRADE,
                district: 'Stari Grad',
            },

            {
                id: 3,
                city: CITIES.BELGRADE,
                district: 'Lazarevac',
                neighborhood: 'Vinca',
            },

            {
                id: 4,
                city: CITIES.BELGRADE,
                district: 'Novi Beograd',
                neighborhood: 'Mirijevo',
                streets: 'Zlatiborska',
            },
        ],
    },
}
