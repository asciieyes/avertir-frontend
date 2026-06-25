import { Incident } from './types'

export interface IncidentSchedule {
    /**
     * Human-readable label for when the incident takes place:
     * `Now` while it is happening, `Today` when it starts today,
     * otherwise a plain date like `April 10`.
     */
    dateLabel: string
    /** Whether the incident is happening right now (render with a critical accent) */
    isHappeningNow: boolean
    /** Time range like `12:00 - 15:00`, or just the start time when there is no end date */
    timeRange: string
}

function isSameDay(a: Date, b: Date) {
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    )
}

function formatTime(date: Date) {
    return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    })
}

function formatDate(date: Date) {
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
}

/**
 * Derives display-ready schedule info for an incident. Dates are stored in UTC
 * and converted to the device's local time by the platform formatters.
 */
export function getIncidentSchedule(
    incident: Incident,
    now: Date = new Date(),
): IncidentSchedule {
    const start = new Date(incident.startDate)
    const end = incident.endDate ? new Date(incident.endDate) : null

    const isHappeningNow = now >= start && (end ? now <= end : true)

    const dateLabel = isHappeningNow
        ? 'Now'
        : isSameDay(start, now)
          ? 'Today'
          : formatDate(start)

    const timeRange = end
        ? `${formatTime(start)} - ${formatTime(end)}`
        : formatTime(start)

    return { dateLabel, isHappeningNow, timeRange }
}
