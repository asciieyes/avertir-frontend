import { useEffect, useState } from 'react'
import Timezone from 'react-native-timezone'
import { TimezoneName } from '@/shared/types'

export function useDeviceTimezone() {
    const [deviceTimezone, setDeviceTimezone] = useState<
        TimezoneName | undefined | null
    >(undefined)

    useEffect(() => {
        setDeviceTimezone(Timezone.getTimeZone() as TimezoneName) // TODO: do not forcefully cast, validate timezone
    }, [])

    return { deviceTimezone }
}
