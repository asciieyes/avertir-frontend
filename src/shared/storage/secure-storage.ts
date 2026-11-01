import * as SecureStore from 'expo-secure-store'
import { StringKeyOf } from '@/shared/types'
import { BaseStorage } from './types'

export class SecureStorage<
    TStorageData extends Record<string, unknown>,
> implements BaseStorage<TStorageData> {
    async getItem<TKey extends StringKeyOf<TStorageData>>(
        key: TKey,
    ): Promise<TStorageData[TKey] | null> {
        const value = await SecureStore.getItemAsync(key)
        return value !== null ? JSON.parse(value) : null
    }

    async setItem<TKey extends StringKeyOf<TStorageData>>(
        key: TKey,
        value: TStorageData[TKey] | null,
    ) {
        await SecureStore.setItemAsync(key, JSON.stringify(value))
    }

    async setMultipleItems(items: Partial<TStorageData>) {
        const keys = Object.keys(items)
        if (keys.length === 0) {
            return
        }

        // No "multi-set"" API to update the keys all at once, so it just updates them iteratively
        for (const key of keys) {
            await SecureStore.setItemAsync(key, JSON.stringify(items[key]))
        }
    }
}
