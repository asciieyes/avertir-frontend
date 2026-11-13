import { mockTimezone } from '@/testing/timezone'

import { isSameDay, isToday, isTomorrow } from './datetime'

describe('Shared / Utils / Datetime', () => {
    afterEach(() => {
        jest.useRealTimers()
    })

    describe('isSameDay', () => {
        test('Must compare days in the local timezone instead of UTC', () => {
            mockTimezone('Europe/Amsterdam')

            const lateEvening = new Date('2020-05-15T21:00:00Z')
            const afterLocalMidnight = new Date('2020-05-15T23:00:00Z')

            expect(isSameDay(lateEvening, afterLocalMidnight)).toBe(false)
        })

        test('Must treat dates of the same local day as the same day', () => {
            mockTimezone('Australia/Adelaide')

            const localMorning = new Date('2020-05-15T22:00:00Z')
            const localEvening = new Date('2020-05-16T12:00:00Z')

            expect(isSameDay(localMorning, localEvening)).toBe(true)
        })
    })

    describe('isToday', () => {
        test('Must detect today in the local timezone', () => {
            mockTimezone('America/Los_Angeles')
            jest.useFakeTimers().setSystemTime(new Date('2020-05-16T02:00:00Z'))

            expect(isToday(new Date('2020-05-15T20:00:00Z'))).toBe(true)
            expect(isToday(new Date('2020-05-16T08:00:00Z'))).toBe(false)
        })
    })

    describe('isToday', () => {
        test('Must detect tomorrow', () => {
            mockTimezone('Europe/Amsterdam')
            jest.useFakeTimers().setSystemTime(new Date('2020-05-14T12:00:00Z'))

            expect(isTomorrow(new Date('2020-05-15T16:00:00Z'))).toBe(true)
            expect(isTomorrow(new Date('2020-05-14T16:00:00Z'))).toBe(false)
            expect(isTomorrow(new Date('2020-05-16T16:00:00Z'))).toBe(false)
        })

        test('Must detect tomorrow on a 25-hour day when clocks go back', () => {
            mockTimezone('Europe/Amsterdam')
            jest.useFakeTimers().setSystemTime(new Date('2020-10-24T22:30:00Z'))

            expect(isTomorrow(new Date('2020-10-26T10:00:00Z'))).toBe(true)
            expect(isTomorrow(new Date('2020-10-25T10:00:00Z'))).toBe(false)
        })

        test('Must detect tomorrow on a 23-hour day when clocks go forward', () => {
            mockTimezone('Europe/Amsterdam')
            jest.useFakeTimers().setSystemTime(new Date('2020-03-29T21:30:00Z'))

            expect(isTomorrow(new Date('2020-03-30T10:00:00Z'))).toBe(true)
            expect(isTomorrow(new Date('2020-03-31T10:00:00Z'))).toBe(false)
        })
    })
})
