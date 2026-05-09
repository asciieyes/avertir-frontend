export interface ResultError {
    name: string
    debugMessage: string
}

export type Result<TSuccessValue, TError> =
    | { ok: true; value: TSuccessValue }
    | { ok: false; error: TError }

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
