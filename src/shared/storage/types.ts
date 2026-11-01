import { StringKeyOf } from '@/shared/types'

export interface BaseStorage<TStorageData extends Record<string, unknown>> {
    getItem<TKey extends StringKeyOf<TStorageData>>(
        key: TKey,
    ): Promise<TStorageData[TKey] | null>

    setItem<TKey extends StringKeyOf<TStorageData>>(
        key: TKey,
        value: TStorageData[TKey] | null,
    ): Promise<void>

    setMultipleItems(items: Partial<TStorageData>): Promise<void>
}
