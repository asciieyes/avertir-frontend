import AsyncStorage from '@react-native-async-storage/async-storage'
import { StringKeyOf } from '@/shared/types'
import { BaseStorage } from './types'

export class DefaultStorage<
    TStorageData extends Record<string, unknown>,
> implements BaseStorage<TStorageData> {
    async getItem<TKey extends StringKeyOf<TStorageData>>(
        key: TKey,
    ): Promise<TStorageData[TKey] | null> {
        const value = await AsyncStorage.getItem(key)
        return value !== null ? JSON.parse(value) : null
    }

    async setItem<TKey extends StringKeyOf<TStorageData>>(
        key: TKey,
        value: TStorageData[TKey] | null,
    ) {
        await AsyncStorage.setItem(key, JSON.stringify(value))
    }

    async setMultipleItems(items: Partial<TStorageData>) {
        const keys = Object.keys(items)
        if (keys.length === 0) {
            return
        }

        await AsyncStorage.multiSet(
            keys.map(key => [key, JSON.stringify(items[key])]),
        )
    }
}
