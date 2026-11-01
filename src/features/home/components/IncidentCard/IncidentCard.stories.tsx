import type { Meta, StoryObj } from '@storybook/react-native'
import { Address, CITIES, COUNTRIES } from '@/core/address'
import { DetailedIncident, INCIDENT_STATUSES, INCIDENT_TYPES } from '@/core/incidents'
import { IncidentCard } from './index'

const HOUR = 60 * 60 * 1000
const now = Date.now()

function makeAddressMock(
    address: Pick<Address, 'id' | 'street'> & Partial<Address>,
): Address {
    return { city: CITIES.AMSTERDAM, country: COUNTRIES.NETHERLANDS, ...address }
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
        dataSourceUrl: 'https://example.com',
        status: INCIDENT_STATUSES.ONGOING,
        impactedCity: CITIES.AMSTERDAM,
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

/** Water outage currently in progress — red "Now" label and red clock. */
export const HappeningNow: Story = {
    args: { incident: makeIncidentMock() },
}

/** Power outage scheduled for later today — "Today" label. */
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

/** Starts on another day — falls back to a plain formatted date (e.g. "June 28"). */
export const FutureDate: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(now + 72 * HOUR).toISOString(),
            endDate: new Date(now + 75 * HOUR).toISOString(),
        }),
    },
}

/** No end date — the time range shows only the start time. */
export const NoEndDate: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(now + 4 * HOUR).toISOString(),
            endDate: null,
        }),
    },
}

/** Exactly two impacted addresses — both shown, no "(+N)" marker. */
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

/** More than two addresses — the remainder collapses into a "(+N)" marker. */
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

/** Very long address names — each row truncates to a single line with an ellipsis. */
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

/** No impacted addresses — the title falls back to the impacted city. */
export const NoAddresses: Story = {
    args: {
        incident: makeIncidentMock({ impactedAddresses: [] }),
    },
}
