export function isToday(date: Date) {
    const today = new Date()
    return new Date(date).setHours(0, 0, 0, 0) === today.setHours(0, 0, 0, 0)
}

const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000
export function isTomorrow(date: Date) {
    const tomorrow = new Date(Date.now() + DAY_IN_MILLISECONDS)
    return new Date(date).setHours(0, 0, 0, 0) === tomorrow.setHours(0, 0, 0, 0)
}
