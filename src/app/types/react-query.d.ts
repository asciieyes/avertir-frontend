import '@tanstack/react-query'

interface MyMeta extends Record<string, unknown> {
    loggingBaseErrorMessage: string
}

declare module '@tanstack/react-query' {
    interface Register {
        queryMeta: MyMeta
        mutationMeta: MyMeta
    }
}
