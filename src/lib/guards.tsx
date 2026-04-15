import { ReactNode, useEffect } from 'react'
import { useAppStorageItem } from '@/lib/storage'
import { useNavigation } from '@react-navigation/native'
import { NAVIGATOR_NAMES } from './navigation/constants'

export function OnboardingNotCompletedGuard({ children }: { children: ReactNode }) {
    const { reset } = useNavigation()

    const isOnboardingCompletedStorage = useAppStorageItem('isOnboardingCompleted')

    useEffect(() => {
        if (isOnboardingCompletedStorage.value === true) {
            reset({ index: 0, routes: [{ name: NAVIGATOR_NAMES.HOME }] })
        }
    }, [isOnboardingCompletedStorage])

    if (
        isOnboardingCompletedStorage.value === undefined ||
        isOnboardingCompletedStorage.value === true
    ) {
        return <></>
    }

    if (!isOnboardingCompletedStorage.value) {
        return children
    }
}
