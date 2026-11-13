import { TimezoneName } from '@/shared/utils/timezone'
import { Language } from '@/core/i18n'
import { Incident, INCIDENT_STATUSES } from './types'

export type IncidentDateLabelType = 'NOW' | 'TODAY' | 'PLAIN_DATE'

export interface IncidentTime {
    dateLabelType: IncidentDateLabelType

    formattedDate: string

    /** Time range like `12:00 - 15:00`, or just the start time when there is no end date */
    timeRange: string
}

function checkIfSameDay(date1: Date, date2: Date) {
    return (
        date1.getUTCFullYear() === date2.getUTCFullYear() &&
        date1.getUTCMonth() === date2.getUTCMonth() &&
        date1.getUTCDate() === date2.getUTCDate()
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
        month: 'long',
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

    const dateLabelType: IncidentDateLabelType = isHappeningNow
        ? 'NOW'
        : checkIfSameDay(start, now)
          ? 'TODAY'
          : 'PLAIN_DATE'

    const timeRange = end
        ? `${formatTime(start, language, timezone)} - ${formatTime(end, language, timezone)}`
        : formatTime(start, language, timezone)

    return {
        dateLabelType,
        formattedDate: formatDate(start, language, timezone),
        timeRange,
    }
}
