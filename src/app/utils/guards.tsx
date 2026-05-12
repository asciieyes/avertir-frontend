import { ReactNode, useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { NAVIGATOR_NAMES } from '@/app/utils/navigation/constants'
import { defaultAppStorage, useAppStorageItem } from '@/app/utils/storage'

export function OnboardingNotCompletedGuard({ children }: { children: ReactNode }) {
    const { reset } = useNavigation()

    const isOnboardingCompletedStorage = useAppStorageItem(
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
