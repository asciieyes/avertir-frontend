import { TimezoneName } from '@/shared/utils/timezone'

declare global {
    var __setHostTimezone: (timezone: TimezoneName) => void
}

export function mockTimezone(timezone: TimezoneName) {
    globalThis.__setHostTimezone(timezone)
}
