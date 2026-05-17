export type AppLoggingAttributes = Partial<{
    queryKey: string
    mutationKey: string
}>

export function formatUnknownError(error: unknown) {
    if (error instanceof Error) {
        return `${error.name}: ${error.message}`
    }

    return JSON.stringify(error)
}
