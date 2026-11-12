export function dedupe<TItem>(items: TItem[]): TItem[] {
    const seenItems = new Set<TItem>()

    return items.filter(item => {
        if (seenItems.has(item)) {
            return false
        }

        seenItems.add(item)

        return true
    })
}
