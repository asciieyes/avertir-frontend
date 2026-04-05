import AsyncStorage from '@react-native-async-storage/async-storage'
import { AddressSearchResponseItem } from '@/lib/frontend-api-client/v1'

export interface AppStorage {
    subscribedAddresses: AddressSearchResponseItem[]
    isOnboardingCompleted: boolean
}

export const appStorage = {
    async getItem(key: keyof AppStorage): Promise<AppStorage[typeof key] | null> {
        const value = await AsyncStorage.getItem(key)
        return value !== null ? JSON.parse(value) : null
    },

    async setItem(key: keyof AppStorage, value: AppStorage[typeof key]) {
        await AsyncStorage.setItem(key, JSON.stringify(value))
    },
}
