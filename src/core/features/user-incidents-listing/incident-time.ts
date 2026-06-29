import { Language } from '@/core/i18n'
import { Incident } from '@/core/incidents'

export enum IncidentDateLabelType {
    NOW = 'NOW',
    TODAY = 'TODAY',
    PLAIN_DATE = 'PLAIN_DATE',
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

function formatTime(date: Date, locale: string) {
    return date.toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    })
}

function formatDate(date: Date, locale: string) {
    return date.toLocaleDateString(locale, {
        month: 'long',
        day: 'numeric',
    })
}

/**
 * Derives display-ready schedule info for an incident. Dates are stored in UTC
 * and converted to the device's local time by the platform formatters.
 */
export function formatIncidentTime(
    incident: Incident,
    language: Language,
): IncidentTime {
    const now = new Date()

    const start = new Date(incident.startDate)
    const end = incident.endDate ? new Date(incident.endDate) : null

    const isHappeningNow = now >= start && (end ? now <= end : true)

    const dateLabelType = isHappeningNow
        ? IncidentDateLabelType.NOW
        : checkIfSameDay(start, now)
          ? IncidentDateLabelType.TODAY
          : IncidentDateLabelType.PLAIN_DATE

    const timeRange = end
        ? `${formatTime(start, language)} - ${formatTime(end, language)}`
        : formatTime(start, language)

    return {
        dateLabelType,
        formattedDate: formatDate(start, language),
        timeRange,
    }
}
