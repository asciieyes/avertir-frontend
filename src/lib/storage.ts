import AsyncStorage from '@react-native-async-storage/async-storage'
import { AddressSearchResponseItem } from '@/lib/frontend-api-client/v1'
import { useEffect, useState } from 'react'

export interface AppStorage {
    subscribedAddresses: AddressSearchResponseItem[]
    isOnboardingCompleted: boolean
    notificationToken: string
}

export const appStorage = {
    async getItem<TKey extends keyof AppStorage>(
        key: TKey,
    ): Promise<AppStorage[TKey] | null> {
        const value = await AsyncStorage.getItem(key)
        return value !== null ? JSON.parse(value) : null
    },

    async setItem<TKey extends keyof AppStorage>(
        key: TKey,
        value: AppStorage[TKey] | null,
    ) {
        await AsyncStorage.setItem(key, JSON.stringify(value))
    },

    async setMultipleItems(items: Partial<AppStorage>) {
        const keys = Object.keys(items)
        if (keys.length === 0) {
            return
        }

        await AsyncStorage.multiSet(
            keys.map(key => [key, JSON.stringify(items[key as keyof AppStorage])]),
        )
    },
}

export function useAppStorageItem<TKey extends keyof AppStorage>(key: TKey) {
    const [itemValue, setItemValue] = useState<AppStorage[TKey] | undefined | null>(
        undefined,
    )

    useEffect(() => {
        let isStillMounted = true

        appStorage.getItem(key).then(value => {
            if (isStillMounted) {
                setItemValue(value)
            }
        })

        return () => {
            isStillMounted = false
        }
    }, [])

    async function setItemValueToStorage(newValue: AppStorage[TKey] | null) {
        setItemValue(newValue)
        await appStorage.setItem(key, newValue)
    }

    return { value: itemValue, setItemValueToStorage }
}
