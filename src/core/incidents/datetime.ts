import { TimezoneName } from '@/shared/utils/timezone'
import { Incident } from './types'

// TODO: move to a feature

export enum IncidentDateLabelType {
    NOW = 'NOW',
    TODAY = 'TODAY',
    BASIC_DATE = 'BASIC_DATE',
}

export interface IncidentTime {
    dateLabelType: IncidentDateLabelType

    formattedDate: string

    /** Time range like `12:00 - 15:00`, or just the start time when there is no end date */
    timeRange: string
}

function checkIfSameDay(date1: Date, date2: Date) {
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    )
}

function formatTime(date: Date) {
    return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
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
export function getIncidentTime(
    incident: Incident,
    locale: string,
    timezone: TimezoneName,
): IncidentTime {
    const now = new Date()

    const start = new Date(incident.startDate)
    const end = incident.endDate ? new Date(incident.endDate) : null

    const isHappeningNow = now >= start && (end ? now <= end : true)

    const dateLabelType = isHappeningNow
        ? IncidentDateLabelType.NOW
        : checkIfSameDay(start, now)
          ? IncidentDateLabelType.TODAY
          : IncidentDateLabelType.BASIC_DATE

    const timeRange = end
        ? `${formatTime(start)} - ${formatTime(end)}`
        : formatTime(start)

    return {
        dateLabelType,
        formattedDate: formatDate(start, locale, timezone),
        timeRange,
    }
}
