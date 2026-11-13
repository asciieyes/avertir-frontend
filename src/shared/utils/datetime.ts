export function isSameDay(date1: Date, date2: Date) {
    return (
        new Date(date1).setHours(0, 0, 0, 0) === new Date(date2).setHours(0, 0, 0, 0)
    )
}

export function isToday(date: Date) {
    const today = new Date()
    return isSameDay(date, today)
}

export function isTomorrow(date: Date) {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return isSameDay(date, tomorrow)
}
