import { useState, useEffect } from 'react'
import { StringKeyOf } from '@/shared/types'
import { BaseStorage } from './types'

export function useAppStorageItem<
    TStorageData extends Record<string, unknown>,
    TKey extends StringKeyOf<TStorageData>,
>(appStorage: BaseStorage<TStorageData>, key: TKey) {
    const [itemValue, setItemValue] = useState<TStorageData[TKey] | undefined | null>(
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

    async function setItemValueToStorage(newValue: TStorageData[TKey] | null) {
        setItemValue(newValue)
        await appStorage.setItem(key, newValue)
    }

    return { value: itemValue, setItemValueToStorage }
}
