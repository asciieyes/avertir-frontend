export interface ResultError {
    name: string
    debugMessage: string
}

export type Result<TSuccessValue, TError extends ResultError> =
    | { ok: true; value: TSuccessValue }
    | { ok: false; error: TError }
