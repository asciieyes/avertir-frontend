export function formatErrorForLogging(error: unknown) {
    if (error instanceof Error) {
        return error
    }

    try {
        return JSON.stringify(error)
    } catch {
        return error
    }
}
