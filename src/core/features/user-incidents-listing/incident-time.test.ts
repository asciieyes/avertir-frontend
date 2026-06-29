import timezoneMock from 'timezone-mock'
import { IncidentStatus, IncidentType } from '@/core/incidents'
import { City } from '@/core/address'
import { formatIncidentTime, IncidentDateLabelType } from './incident-time'

const INCIDENT_BASE_MOCK = {
    id: 'incident-1',
    dataSourceUrl: '',
    impactedCity: City.AMSTERDAM,
    startDate: new Date(),
    type: IncidentType.POWER_OUTAGE,
    status: IncidentStatus.ONGOING,
}

describe('Core / User incident listing / Incident time', () => {
    afterEach(() => {
        timezoneMock.unregister()
    })

    test('Must return correct dates for specific timezone', () => {
        jest.useFakeTimers().setSystemTime(new Date('2020-05-14 12:00 UTC'))
        timezoneMock.register('Europe/London')

        const startDate = new Date('2020-05-15T16:00Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
            },
            'en-US',
        )

        expect(incidentTime.formattedDate).toBe('May 15')
        expect(incidentTime.dateLabelType).toBe(IncidentDateLabelType.PLAIN_DATE)
        expect(incidentTime.timeRange).toBe(
            // Not hard-coding the time due to summer time clock switches
            startDate.toLocaleTimeString('en-US', {
                hour: '2-digit',
                hour12: false,
                minute: '2-digit',
            }),
        )
    })

    test('Must return today label type', () => {
        jest.useFakeTimers().setSystemTime(new Date('2020-05-15 20:00 UTC'))
        timezoneMock.register('Australia/Adelaide')

        const startDate = new Date('2020-05-15T22:00Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
            },
            'en-US',
        )

        expect(incidentTime.formattedDate).toBe('May 16')
        expect(incidentTime.dateLabelType).toBe(IncidentDateLabelType.TODAY)
        expect(incidentTime.timeRange).toBe(
            startDate.toLocaleTimeString('en-US', {
                hour: '2-digit',
                hour12: false,
                minute: '2-digit',
            }),
        )
    })

    test('Must return now label type', () => {
        jest.useFakeTimers().setSystemTime(new Date('2020-05-15 20:00 UTC'))
        timezoneMock.register('US/Pacific')

        const startDate = new Date('2020-05-15T19:59Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
            },
            'en-US',
        )

        expect(incidentTime.formattedDate).toBe('May 15')
        expect(incidentTime.dateLabelType).toBe(IncidentDateLabelType.NOW)
        expect(incidentTime.timeRange).toBe(
            startDate.toLocaleTimeString('en-US', {
                hour: '2-digit',
                hour12: false,
                minute: '2-digit',
            }),
        )
    })

    test('Must return proper time range', () => {
        jest.useFakeTimers().setSystemTime(new Date('2020-05-15 20:00 UTC'))
        timezoneMock.register('Brazil/East')

        const startDate = new Date('2020-05-15T19:59Z')
        const endDate = new Date('2020-05-15T20:15Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
                endDate: endDate.toISOString(),
            },
            'en-US',
        )

        expect(incidentTime.formattedDate).toBe('May 15')
        expect(incidentTime.dateLabelType).toBe(IncidentDateLabelType.NOW)
        expect(incidentTime.timeRange).toBe(
            `${startDate.toLocaleTimeString('en-US', {
                hour: '2-digit',
                hour12: false,
                minute: '2-digit',
            })} - ${endDate.toLocaleTimeString('en-US', {
                hour: '2-digit',
                hour12: false,
                minute: '2-digit',
            })}`,
        )
    })
})
