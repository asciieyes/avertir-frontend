import { useEffect, useState } from 'react'

export function useDebouncedValue<TValue>(value: TValue, delayMilliseconds: number) {
    const [debouncedValue, setDebouncedValue] = useState(value)

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value)
        }, delayMilliseconds)

        return () => {
            clearTimeout(handler)
        }
    }, [value])

    return debouncedValue
}
