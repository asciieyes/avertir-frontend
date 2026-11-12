import { TimezoneName } from '@/shared/utils/timezone'
import { Language } from '@/core/i18n'
import { Incident, INCIDENT_STATUSES } from './types'

export type IncidentDateLabelType = 'NOW' | 'TODAY' | 'TOMORROW' | 'PLAIN_DATE'

export interface IncidentTime {
    dateLabelType: IncidentDateLabelType

    formattedDate: string

    formattedStartTime: string

    /** Includes the date when the incident ends on another day, like `Dec 8  15:00` */
    formattedEndTime: string | null
}

const MILLISECONDS_IN_DAY = 24 * 60 * 60 * 1000

function getCalendarDayIndex(date: Date, timeZone: TimezoneName) {
    const dateParts = new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        timeZone,
    }).formatToParts(date)

    const getDatePart = (type: Intl.DateTimeFormatPartTypes) =>
        Number(dateParts.find(part => part.type === type)?.value)

    return (
        Date.UTC(getDatePart('year'), getDatePart('month') - 1, getDatePart('day')) /
        MILLISECONDS_IN_DAY
    )
}

function formatTime(date: Date, locale: string, timeZone: TimezoneName) {
    return date.toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone,
    })
}

function formatDate(date: Date, locale: string, timeZone: TimezoneName) {
    return date.toLocaleDateString(locale, {
        month: 'short',
        day: 'numeric',
        timeZone,
    })
}

/**
 * Derives display-ready schedule info for an incident. Dates are stored in UTC
 * and converted to the device's local time by the platform formatters.
 */
export function formatIncidentTime(
    incident: Incident,
    language: Language,
    timezone: TimezoneName,
): IncidentTime {
    const now = new Date()

    const start = new Date(incident.startDate)
    const end = incident.endDate ? new Date(incident.endDate) : null

    const isEnded = end ? now >= end : false
    const isHappeningNow =
        now >= start && !isEnded && incident.status === INCIDENT_STATUSES.PRESENT

    const todayIndex = getCalendarDayIndex(now, timezone)
    const startDayIndex = getCalendarDayIndex(start, timezone)

    const dateLabelType: IncidentDateLabelType = isHappeningNow
        ? 'NOW'
        : startDayIndex === todayIndex
          ? 'TODAY'
          : startDayIndex === todayIndex + 1
            ? 'TOMORROW'
            : 'PLAIN_DATE'

    return {
        dateLabelType,
        formattedDate: formatDate(start, language, timezone),
        formattedStartTime: formatTime(start, language, timezone),
        formattedEndTime: end
            ? formatEndTime(
                  end,
                  isHappeningNow ? todayIndex : startDayIndex,
                  language,
                  timezone,
              )
            : null,
    }
}

function formatEndTime(
    end: Date,
    referenceDayIndex: number,
    language: Language,
    timezone: TimezoneName,
) {
    const formattedTime = formatTime(end, language, timezone)

    if (getCalendarDayIndex(end, timezone) === referenceDayIndex) {
        return formattedTime
    }

    return `${formatDate(end, language, timezone)}  ${formattedTime}`
}
