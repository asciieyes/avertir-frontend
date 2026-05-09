export interface ResultError {
    name: string
    debugMessage: string
}

export type Result<TSuccessValue, TError> =
    | { ok: true; value: TSuccessValue }
    | { ok: false; error: TError }

/**
 * Converts a function that uses exceptions to a function that returns a {@link Result} type
 *
 * > ⚠️ Use only when you need to **handle** the exception, otherwise just let it **propagate**
 */
export async function tryCatchAsync<TResult>(
    func: () => Promise<TResult>,
): Promise<Result<TResult, unknown>> {
    try {
        const data = await func()
        return { ok: true, value: data }
    } catch (error: unknown) {
        return { ok: false, error }
    }
}
