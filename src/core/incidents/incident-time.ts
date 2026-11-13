import { isSameDay, isToday, isTomorrow } from '@/shared/utils/datetime'

import { Language } from '@/core/i18n'

import { Incident, INCIDENT_STATUSES } from './types'

export type IncidentDateLabelType = 'NOW' | 'TODAY' | 'TOMORROW' | 'PLAIN_DATE'

export interface IncidentTime {
    dateLabelType: IncidentDateLabelType

    formattedDate: string

    startTime: string

    /** Includes the date when the incident ends on another day, like `Dec 8  15:00` */
    endTime: string | null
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
        month: 'short',
        day: 'numeric',
    })
}

function formatEndTime(end: Date, isEndingSameDay: boolean, language: Language) {
    const formattedTime = formatTime(end, language)

    // Ends on the same day - simple label ("Until 12:00")
    if (isEndingSameDay) {
        return formattedTime
    }

    // Multi-day incident - date + time
    return `${formatDate(end, language)}  ${formattedTime}`
}

function getLabelType(
    isHappeningNow: boolean,
    startDate: Date,
): IncidentDateLabelType {
    if (isHappeningNow) {
        return 'NOW'
    } else if (isToday(startDate)) {
        return 'TODAY'
    } else if (isTomorrow(startDate)) {
        return 'TOMORROW'
    } else {
        return 'PLAIN_DATE'
    }
}

export function formatIncidentTime(
    incident: Incident,
    language: Language,
): IncidentTime {
    const now = new Date()

    const startDate = new Date(incident.startDate)

    const endDate = incident.endDate ? new Date(incident.endDate) : null

    const isEnded = endDate ? now >= endDate : false
    const isHappeningNow =
        now >= startDate && !isEnded && incident.status === INCIDENT_STATUSES.PRESENT

    const isEndingToday = endDate ? isToday(endDate) : false
    const isEndingSameDayInFuture = endDate ? isSameDay(startDate, endDate) : false
    const isEndingSameDay = isHappeningNow ? isEndingToday : isEndingSameDayInFuture

    return {
        dateLabelType: getLabelType(isHappeningNow, startDate),
        formattedDate: formatDate(startDate, language),
        startTime: formatTime(startDate, language),
        endTime: endDate ? formatEndTime(endDate, isEndingSameDay, language) : null,
    }
}
