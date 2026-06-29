import { IncidentStatus, IncidentType } from '@/core/incidents'
import { City } from '@/core/address'
import { formatIncidentTime, IncidentDateLabelType } from './incident-time'

const INCIDENT_BASE_MOCK = {
    id: 'incident-1',
    dataSourceUrl: '',
    impactedCity: City.AMSTERDAM,
    type: IncidentType.POWER_OUTAGE,
    status: IncidentStatus.ONGOING,
}

describe('Core / User incident listing / Incident time', () => {
    afterEach(() => {
        jest.clearAllMocks()
    })

    test('Must return correct dates for specific timezone', () => {
        jest.useFakeTimers().setSystemTime(new Date('2020-05-14T12:00:00Z'))

        const startDate = new Date('2020-05-15T16:00:00Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
            },
            'en-US',
            'Europe/Amsterdam',
        )

        expect(incidentTime.formattedDate).toBe('May 15')
        expect(incidentTime.dateLabelType).toBe(IncidentDateLabelType.PLAIN_DATE)
        expect(incidentTime.timeRange).toBe('18:00')
    })

    test('Must account for clock switches (e.g. summer time)', () => {
        jest.useFakeTimers().setSystemTime(new Date('2020-11-14T12:00:00Z'))

        const startDate = new Date('2020-11-14T16:00:00Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
            },
            'en-US',
            'Europe/Amsterdam',
        )

        expect(incidentTime.formattedDate).toBe('November 14')
        expect(incidentTime.dateLabelType).toBe(IncidentDateLabelType.TODAY)
        expect(incidentTime.timeRange).toBe('17:00')
    })

    test('Must return today label type', () => {
        jest.useFakeTimers().setSystemTime(new Date('2020-05-15T20:00:00Z'))

        const startDate = new Date('2020-05-15T22:00:00Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
            },
            'en-US',
            'Australia/Adelaide'
        )

        expect(incidentTime.formattedDate).toBe('May 16')
        expect(incidentTime.dateLabelType).toBe(IncidentDateLabelType.TODAY)
        expect(incidentTime.timeRange).toBe('07:30')
    })

    test('Must return now label type', () => {
        jest.useFakeTimers().setSystemTime(new Date('2020-05-15T20:00:00Z'))

        const startDate = new Date('2020-05-15T19:59:00Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
            },
            'en-US',
            'US/Pacific'
        )

        expect(incidentTime.formattedDate).toBe('May 15')
        expect(incidentTime.dateLabelType).toBe(IncidentDateLabelType.NOW)
        expect(incidentTime.timeRange).toBe('12:59')
    })

    test('Must return proper time range', () => {
        jest.useFakeTimers().setSystemTime(new Date('2020-05-15T20:00:00Z'))

        const startDate = new Date('2020-05-15T19:59:00Z')
        const endDate = new Date('2020-05-15T20:15:00Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
                endDate: endDate.toISOString(),
            },
            'en-US',
            'Brazil/East'
        )

        expect(incidentTime.formattedDate).toBe('May 15')
        expect(incidentTime.dateLabelType).toBe(IncidentDateLabelType.NOW)
        expect(incidentTime.timeRange).toBe('16:59 - 17:15')
    })
})
