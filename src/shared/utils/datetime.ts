export function isSameDay(date1: Date, date2: Date) {
    return (
        new Date(date1).setHours(0, 0, 0, 0) === new Date(date2).setHours(0, 0, 0, 0)
    )
}

export function isToday(date: Date) {
    const today = new Date()
    return isSameDay(date, today)
}

const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000
export function isTomorrow(date: Date) {
    const tomorrow = new Date(Date.now() + DAY_IN_MILLISECONDS)
    return isSameDay(date, tomorrow)
}
