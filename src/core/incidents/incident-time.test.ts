import { INCIDENT_STATUSES, INCIDENT_TYPES } from '@/core/incidents'
import { formatIncidentTime } from './incident-time'

const INCIDENT_BASE_MOCK = {
    id: 'incident-1',
    provider: 'ED',
    type: INCIDENT_TYPES.POWER_OUTAGE,
    status: INCIDENT_STATUSES.PRESENT,
}

describe('Core / User incident listing / Incident time', () => {
    afterEach(() => {
        jest.clearAllMocks()
    })

    test('Must return correct dates for specific timezone', () => {
        // TODO: mock america sao paulo
        jest.useFakeTimers().setSystemTime(new Date('2020-05-14T15:00:00Z'))

        const startDate = new Date('2020-05-15T16:00:00Z')

        const incidentTime = formatIncidentTime(
            {
                ...INCIDENT_BASE_MOCK,
                startDate: startDate.toISOString(),
            },
            'en-US',
        )

        expect(incidentTime.formattedDate).toBe('May 15')
        expect(incidentTime.dateLabelType).toBe('TOMORROW')
        expect(incidentTime.startTime).toBe('12:00')
        expect(incidentTime.endTime).toBeNull()
    })

    // test('Must account for clock switches (e.g. summer time)', () => {
    //     jest.useFakeTimers().setSystemTime(new Date('2020-11-14T12:00:00Z'))
    //
    //     const startDate = new Date('2020-11-14T16:00:00Z')
    //
    //     const incidentTime = formatIncidentTime(
    //         {
    //             ...INCIDENT_BASE_MOCK,
    //             startDate: startDate.toISOString(),
    //         },
    //         'en-US',
    //         'Europe/Amsterdam',
    //     )
    //
    //     expect(incidentTime.formattedDate).toBe('Nov 14')
    //     expect(incidentTime.dateLabelType).toBe('TODAY')
    //     expect(incidentTime.startTime).toBe('17:00')
    // })
    //
    // test('Must return today label type', () => {
    //     jest.useFakeTimers().setSystemTime(new Date('2020-05-15T20:00:00Z'))
    //
    //     const startDate = new Date('2020-05-15T22:00:00Z')
    //
    //     const incidentTime = formatIncidentTime(
    //         {
    //             ...INCIDENT_BASE_MOCK,
    //             startDate: startDate.toISOString(),
    //         },
    //         'en-US',
    //         'Australia/Adelaide',
    //     )
    //
    //     expect(incidentTime.formattedDate).toBe('May 16')
    //     expect(incidentTime.dateLabelType).toBe('TODAY')
    //     expect(incidentTime.startTime).toBe('07:30')
    // })
    //
    // test('Must return now label type', () => {
    //     jest.useFakeTimers().setSystemTime(new Date('2020-05-15T20:00:00Z'))
    //
    //     const startDate = new Date('2020-05-15T19:59:00Z')
    //
    //     const incidentTime = formatIncidentTime(
    //         {
    //             ...INCIDENT_BASE_MOCK,
    //             startDate: startDate.toISOString(),
    //         },
    //         'en-US',
    //         'America/Los_Angeles',
    //     )
    //
    //     expect(incidentTime.formattedDate).toBe('May 15')
    //     expect(incidentTime.dateLabelType).toBe('NOW')
    //     expect(incidentTime.startTime).toBe('12:59')
    // })
    //
    // test('Must return proper time range', () => {
    //     jest.useFakeTimers().setSystemTime(new Date('2020-05-15T20:00:00Z'))
    //
    //     const startDate = new Date('2020-05-15T19:59:00Z')
    //     const endDate = new Date('2020-05-15T20:15:00Z')
    //
    //     const incidentTime = formatIncidentTime(
    //         {
    //             ...INCIDENT_BASE_MOCK,
    //             startDate: startDate.toISOString(),
    //             endDate: endDate.toISOString(),
    //         },
    //         'en-US',
    //         'America/Sao_Paulo',
    //     )
    //
    //     expect(incidentTime.formattedDate).toBe('May 15')
    //     expect(incidentTime.dateLabelType).toBe('NOW')
    //     expect(incidentTime.startTime).toBe('16:59')
    //     expect(incidentTime.endTime).toBe('17:15')
    // })
    //
    // test('Must compare days in the given timezone instead of UTC', () => {
    //     jest.useFakeTimers().setSystemTime(new Date('2020-05-15T21:00:00Z'))
    //
    //     const incidentTime = formatIncidentTime(
    //         {
    //             ...INCIDENT_BASE_MOCK,
    //             startDate: '2020-05-15T23:00:00Z',
    //         },
    //         'en-US',
    //         'Europe/Amsterdam',
    //     )
    //
    //     expect(incidentTime.formattedDate).toBe('May 16')
    //     expect(incidentTime.dateLabelType).toBe('TOMORROW')
    // })
    //
    // test('Must return plain date label type for dates after tomorrow', () => {
    //     jest.useFakeTimers().setSystemTime(new Date('2020-05-14T12:00:00Z'))
    //
    //     const incidentTime = formatIncidentTime(
    //         {
    //             ...INCIDENT_BASE_MOCK,
    //             startDate: '2020-05-16T10:00:00Z',
    //         },
    //         'en-US',
    //         'Europe/Amsterdam',
    //     )
    //
    //     expect(incidentTime.formattedDate).toBe('May 16')
    //     expect(incidentTime.dateLabelType).toBe('PLAIN_DATE')
    // })
    //
    // test('Must include the date in the end time of a multi-day incident', () => {
    //     jest.useFakeTimers().setSystemTime(new Date('2020-12-04T08:00:00Z'))
    //
    //     const incidentTime = formatIncidentTime(
    //         {
    //             ...INCIDENT_BASE_MOCK,
    //             startDate: '2020-12-04T11:00:00Z',
    //             endDate: '2020-12-05T14:00:00Z',
    //         },
    //         'en-US',
    //         'Europe/Amsterdam',
    //     )
    //
    //     expect(incidentTime.dateLabelType).toBe('TODAY')
    //     expect(incidentTime.startTime).toBe('12:00')
    //     expect(incidentTime.endTime).toBe('Dec 5  15:00')
    // })
    //
    // test('Must include the date in the end time of an ongoing incident ending on another day', () => {
    //     jest.useFakeTimers().setSystemTime(new Date('2020-12-06T08:00:00Z'))
    //
    //     const incidentTime = formatIncidentTime(
    //         {
    //             ...INCIDENT_BASE_MOCK,
    //             startDate: '2020-12-06T07:00:00Z',
    //             endDate: '2020-12-08T14:00:00Z',
    //         },
    //         'en-US',
    //         'Europe/Amsterdam',
    //     )
    //
    //     expect(incidentTime.dateLabelType).toBe('NOW')
    //     expect(incidentTime.endTime).toBe('Dec 8  15:00')
    // })
    //
    // test('Must omit the date in the end time of an ongoing incident ending today', () => {
    //     jest.useFakeTimers().setSystemTime(new Date('2020-12-06T08:00:00Z'))
    //
    //     const incidentTime = formatIncidentTime(
    //         {
    //             ...INCIDENT_BASE_MOCK,
    //             startDate: '2020-12-05T07:00:00Z',
    //             endDate: '2020-12-06T14:00:00Z',
    //         },
    //         'en-US',
    //         'Europe/Amsterdam',
    //     )
    //
    //     expect(incidentTime.dateLabelType).toBe('NOW')
    //     expect(incidentTime.endTime).toBe('15:00')
    // })
})
