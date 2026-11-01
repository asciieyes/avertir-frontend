import { ReactNode, useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { NAVIGATOR_NAMES } from '@/shared/page-names'
import { defaultAppStorage } from '@/core/storage'
import { useStorageItem } from '@/shared/storage'

export function OnboardingNotCompletedGuard({ children }: { children: ReactNode }) {
    const { reset } = useNavigation()

    const isOnboardingCompletedStorage = useStorageItem(
        defaultAppStorage,
        'isOnboardingCompleted',
    )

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
