import type { Meta, StoryObj } from '@storybook/react-native'
import { Address, CITIES, COUNTRIES } from '@/core/address'
import { DetailedIncident, INCIDENT_STATUSES, INCIDENT_TYPES } from '@/core/incidents'
import { IncidentCard } from './index'

const HOUR = 60 * 60 * 1000
const now = Date.now()

function makeAddressMock(
    address: Pick<Address, 'id' | 'street'> & Partial<Address>,
): Address {
    return {
        city: CITIES.AMSTERDAM,
        country: COUNTRIES.NETHERLANDS,
        district: 'Amsterdam-Zuid',
        ...address,
    }
}

function makeIncidentMock(
    overrides: Partial<DetailedIncident> = {},
): DetailedIncident {
    return {
        id: '1',
        type: INCIDENT_TYPES.WATER_OUTAGE,
        // Happening now: started an hour ago, ends in two hours
        startDate: new Date(now - HOUR).toISOString(),
        endDate: new Date(now + 2 * HOUR).toISOString(),
        provider: 'BVK_PLANNED',
        status: INCIDENT_STATUSES.PRESENT,
        impactedAddresses: [
            makeAddressMock({ id: 'a1', street: 'Museumstraat', addressNumber: '5' }),
        ],
        ...overrides,
    }
}

const meta: Meta<typeof IncidentCard> = {
    component: IncidentCard,
}

export default meta

type Story = StoryObj<typeof IncidentCard>

export const HappeningNow: Story = {
    args: { incident: makeIncidentMock() },
}

export const ScheduledToday: Story = {
    args: {
        incident: makeIncidentMock({
            type: INCIDENT_TYPES.POWER_OUTAGE,
            startDate: new Date(now + 4 * HOUR).toISOString(),
            endDate: new Date(now + 7 * HOUR).toISOString(),
            impactedAddresses: [
                makeAddressMock({ id: 'a1', street: 'Plein', addressNumber: '31' }),
            ],
        }),
    },
}

export const FutureDate: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(now + 72 * HOUR).toISOString(),
            endDate: new Date(now + 75 * HOUR).toISOString(),
        }),
    },
}

export const NoEndDate: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(now + 4 * HOUR).toISOString(),
            endDate: null,
        }),
    },
}

export const TwoAddresses: Story = {
    args: {
        incident: makeIncidentMock({
            impactedAddresses: [
                makeAddressMock({ id: 'a1', street: 'Plein', addressNumber: '5' }),
                makeAddressMock({
                    id: 'a2',
                    street: 'Museumstraat',
                    addressNumber: '31',
                }),
            ],
        }),
    },
}

export const MultipleDistricts: Story = {
    args: {
        incident: makeIncidentMock({
            impactedAddresses: [
                makeAddressMock({
                    id: 'a1',
                    street: 'Van Limburg Stirumplein',
                    addressNumber: '5',
                    district: 'West',
                    neighborhood: 'Staatsliedenbuurt',
                }),
                makeAddressMock({
                    id: 'a2',
                    street: 'Museumstraat',
                    addressNumber: '31',
                }),
            ],
        }),
    },
}

export const ManyAddresses: Story = {
    args: {
        incident: makeIncidentMock({
            impactedAddresses: [
                makeAddressMock({ id: 'a1', street: 'Plein', addressNumber: '31' }),
                makeAddressMock({
                    id: 'a2',
                    street: 'Knez Mihailova',
                    addressNumber: '4',
                }),
                makeAddressMock({
                    id: 'a3',
                    street: 'Cara Dušana',
                    addressNumber: '12',
                }),
                makeAddressMock({
                    id: 'a4',
                    street: 'Kralja Petra',
                    addressNumber: '8',
                }),
                makeAddressMock({
                    id: 'a5',
                    street: 'Skadarska',
                    addressNumber: '29',
                }),
            ],
        }),
    },
}

export const LongAddressNames: Story = {
    args: {
        incident: makeIncidentMock({
            impactedAddresses: [
                makeAddressMock({
                    id: 'a1',
                    street: 'Bulevar Mihajla Pupina kralja Aleksandra Karađorđevića',
                    addressNumber: '143b',
                }),
                makeAddressMock({
                    id: 'a2',
                    street: 'Bulevar Zorana Đinđića novi gradski prolaz',
                    addressNumber: '64a',
                }),
                makeAddressMock({
                    id: 'a3',
                    street: 'Cara Dušana',
                    addressNumber: '12',
                }),
            ],
        }),
    },
}

export const NoAddresses: Story = {
    args: {
        incident: makeIncidentMock({ impactedAddresses: [] }),
    },
}
