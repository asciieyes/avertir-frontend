import type { Meta, StoryObj } from '@storybook/react-native'

import { Address, CITIES, COUNTRIES } from '@/core/address'
import { ImpactedLocation, INCIDENT_STATUSES, INCIDENT_TYPES } from '@/core/incidents'

import { DetailedIncident } from '../../types'
import { IncidentDetailsHeader } from './index'

const HOUR = 60 * 60 * 1000
const startOfToday = new Date().setHours(0, 0, 0, 0)

let impactedLocationMockId = 0

function makeImpactedLocationMock(district: string | null): ImpactedLocation {
    impactedLocationMockId += 1

    return {
        id: `location-${impactedLocationMockId}`,
        city: CITIES.BELGRADE,
        district,
        streets: 'Cara Dušana 4',
    }
}

function makeAddressMock(id: string, district: string): Address {
    return {
        id,
        city: CITIES.BELGRADE,
        country: COUNTRIES.SERBIA,
        district,
        street: 'Cara Dušana',
        addressNumber: '4',
    }
}

function makeDetailedIncidentMock(
    overrides: Partial<DetailedIncident> = {},
): DetailedIncident {
    return {
        id: '1',
        type: INCIDENT_TYPES.WATER_OUTAGE,
        startDate: new Date(Date.now() + HOUR).toISOString(),
        endDate: new Date(Date.now() + 4 * HOUR).toISOString(),
        provider: 'BVK_PLANNED',
        status: INCIDENT_STATUSES.PRESENT,
        impactedLocations: [
            makeImpactedLocationMock('Stari Grad'),
            makeImpactedLocationMock('Vračar'),
        ],
        impactedAddresses: [],
        ...overrides,
    }
}

const meta: Meta<typeof IncidentDetailsHeader> = {
    component: IncidentDetailsHeader,
    args: {
        onBackPress: () => {},
    },
}

export default meta

type Story = StoryObj<typeof IncidentDetailsHeader>

export const TodaySingleDay: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday + 22 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 23 * HOUR).toISOString(),
        }),
    },
}

export const TodayMultiDay: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday + 22 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 63 * HOUR).toISOString(),
        }),
    },
}

export const TomorrowSingleDay: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday + 36 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 39 * HOUR).toISOString(),
        }),
    },
}

export const TomorrowMultiDay: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday + 36 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 87 * HOUR).toISOString(),
        }),
    },
}

export const NowSingleDay: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday).toISOString(),
            endDate: new Date(startOfToday + 23.9 * HOUR).toISOString(),
        }),
    },
}

export const NowMultiDay: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday).toISOString(),
            endDate: new Date(startOfToday + 87 * HOUR).toISOString(),
        }),
    },
}

export const NowNoEndDate: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday).toISOString(),
            endDate: null,
        }),
    },
}

export const FutureDate: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday + 84 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 87 * HOUR).toISOString(),
        }),
    },
}

export const FutureDateMultiDay: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday + 84 * HOUR).toISOString(),
            endDate: new Date(startOfToday + 135 * HOUR).toISOString(),
        }),
    },
}

export const FutureNoEndDate: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            startDate: new Date(startOfToday + 84 * HOUR).toISOString(),
            endDate: null,
        }),
    },
}

export const PowerOutage: Story = {
    args: {
        incident: makeDetailedIncidentMock({ type: INCIDENT_TYPES.POWER_OUTAGE }),
    },
}

export const ImpactedAddresses: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            impactedLocations: [],
            impactedAddresses: [makeAddressMock('a1', 'Savski Venac')],
        }),
    },
}

export const DuplicateDistricts: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            impactedLocations: [
                makeImpactedLocationMock('Stari Grad'),
                makeImpactedLocationMock('Vračar'),
                makeImpactedLocationMock('Stari Grad'),
                makeImpactedLocationMock(null),
            ],
            impactedAddresses: [makeAddressMock('a1', 'Vračar')],
        }),
    },
}

export const ManyDistricts: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            impactedLocations: [
                'Stari Grad',
                'Vračar',
                'Savski Venac',
                'Novi Beograd',
                'Čukarica',
                'Rakovica',
                'Voždovac',
            ].map(makeImpactedLocationMock),
        }),
    },
}

export const NoDistricts: Story = {
    args: {
        incident: makeDetailedIncidentMock({
            impactedLocations: [makeImpactedLocationMock(null)],
        }),
    },
}
