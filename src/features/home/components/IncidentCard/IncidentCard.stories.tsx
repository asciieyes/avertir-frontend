import type { Meta, StoryObj } from '@storybook/react-native'
import { Incident, INCIDENT_STATUSES, INCIDENT_TYPES } from '@/core/incidents'
import { IncidentCard, IncidentCardLocation } from './index'

const HOUR = 60 * 60 * 1000
const startOfToday = new Date().setHours(0, 0, 0, 0)
const endOfToday = new Date().setHours(23, 59, 0, 0)

function makeLocationMock(
    location: Pick<IncidentCardLocation, 'key' | 'title'> &
        Partial<IncidentCardLocation>,
): IncidentCardLocation {
    return {
        district: 'Amsterdam-Zuid',
        ...location,
    }
}

function makeIncidentMock(overrides: Partial<Incident> = {}): Incident {
    return {
        id: '1',
        type: INCIDENT_TYPES.WATER_OUTAGE,
        startDate: new Date(startOfToday).toISOString(),
        endDate: new Date(endOfToday).toISOString(),
        provider: 'BVK_PLANNED',
        status: INCIDENT_STATUSES.PRESENT,
        ...overrides,
    }
}

const meta: Meta<typeof IncidentCard> = {
    component: IncidentCard,
    args: {
        locations: [makeLocationMock({ key: 'a1', title: 'Museumstraat' })],
    },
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
            startDate: new Date(startOfToday + 23 * HOUR).toISOString(),
            endDate: new Date(endOfToday).toISOString(),
        }),
        locations: [makeLocationMock({ key: 'a1', title: 'Plein' })],
    },
}

export const FutureDate: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(startOfToday + 84 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 87 * HOUR).toISOString(),
        }),
    },
}

export const HappeningNowMultiDay: Story = {
    args: {
        incident: makeIncidentMock({
            endDate: new Date(startOfToday + 87 * HOUR).toISOString(),
        }),
    },
}

export const HappeningNowNoEndDate: Story = {
    args: { incident: makeIncidentMock({ endDate: null }) },
}

export const ScheduledTodayMultiDay: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(startOfToday + 23 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 63 * HOUR).toISOString(),
        }),
    },
}

export const ScheduledTomorrow: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(startOfToday + 36 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 39 * HOUR).toISOString(),
        }),
    },
}

export const ScheduledTomorrowMultiDay: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(startOfToday + 36 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 87 * HOUR).toISOString(),
        }),
    },
}

export const FutureDateMultiDay: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(startOfToday + 84 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 135 * HOUR).toISOString(),
        }),
    },
}

export const NoEndDate: Story = {
    args: {
        incident: makeIncidentMock({
            startDate: new Date(startOfToday + 23 * HOUR).toISOString(),
            endDate: null,
        }),
    },
}

export const TwoLocations: Story = {
    args: {
        incident: makeIncidentMock(),
        locations: [
            makeLocationMock({ key: 'a1', title: 'Plein' }),
            makeLocationMock({ key: 'a2', title: 'Museumstraat' }),
        ],
    },
}

export const MultipleDistricts: Story = {
    args: {
        incident: makeIncidentMock(),
        locations: [
            makeLocationMock({
                key: 'a1',
                title: 'Van Limburg Stirumplein',
                district: 'West',
            }),
            makeLocationMock({ key: 'a2', title: 'Museumstraat' }),
        ],
    },
}

export const DuplicateDistricts: Story = {
    args: {
        incident: makeIncidentMock(),
        locations: [
            makeLocationMock({ key: 'a1', title: 'Plein', district: 'West' }),
            makeLocationMock({ key: 'a2', title: 'Museumstraat' }),
            makeLocationMock({ key: 'a3', title: 'Kinkerstraat', district: 'West' }),
        ],
    },
}

export const ManyLocations: Story = {
    args: {
        incident: makeIncidentMock(),
        locations: [
            makeLocationMock({ key: 'a1', title: 'Plein' }),
            makeLocationMock({ key: 'a2', title: 'Knez Mihailova' }),
            makeLocationMock({ key: 'a3', title: 'Cara Dušana' }),
            makeLocationMock({ key: 'a4', title: 'Kralja Petra' }),
            makeLocationMock({ key: 'a5', title: 'Skadarska' }),
        ],
    },
}

export const LongLocationTitles: Story = {
    args: {
        incident: makeIncidentMock(),
        locations: [
            makeLocationMock({
                key: 'a1',
                title: 'Bulevar Mihajla Pupina kralja Aleksandra Karađorđevića',
            }),
            makeLocationMock({
                key: 'a2',
                title: 'Bulevar Zorana Đinđića novi gradski prolaz',
            }),
            makeLocationMock({ key: 'a3', title: 'Cara Dušana' }),
        ],
    },
}

export const ImpactedLocationStreets: Story = {
    args: {
        incident: makeIncidentMock({ type: INCIDENT_TYPES.POWER_OUTAGE }),
        locations: [
            makeLocationMock({
                key: '0',
                title: 'Bunarska: 2, 4, 6, 8, 10, 12, 14, 16',
                district: 'Rakovica',
            }),
            ...Array.from({ length: 125 }, (_, index) =>
                makeLocationMock({
                    key: String(index + 1),
                    title: 'Trg Nikole Pašića 7',
                    district: 'Stari Grad',
                }),
            ),
        ],
    },
}

export const NoDistricts: Story = {
    args: {
        incident: makeIncidentMock(),
        locations: [
            makeLocationMock({ key: '0', title: 'Belgrade', district: null }),
        ],
    },
}

export const NoLocations: Story = {
    args: {
        incident: makeIncidentMock(),
        locations: [],
    },
}
