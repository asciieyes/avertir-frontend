import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query'
import createFetchClient from 'openapi-fetch'
import createClient from 'openapi-react-query'
import { paths } from '@/shared/frontend-api-client/v1'
import { formatErrorForLogging } from '@/shared/logging'
import { authMiddleware } from '@/app/modules/auth'
import { AppLogger } from '@/app/utils/logging'

export const apiFetchClient = createFetchClient<paths>({
    baseUrl: process.env.EXPO_PUBLIC_FRONTEND_API_URL,
})

apiFetchClient.use(authMiddleware)

const logger = new AppLogger('app')

export const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: 2 } },
    queryCache: new QueryCache({
        onError(error, query) {
            logger.logError(
                `Query error. ${query.meta?.loggingBaseErrorMessage || ''}`,
                {
                    queryError: formatErrorForLogging(error),
                    queryKey: JSON.stringify(query.options.queryKey),
                },
            )
        },
    }),

    mutationCache: new MutationCache({
        onError(error, _, __, mutation) {
            logger.logError(
                `Mutation error. ${mutation.meta?.loggingBaseErrorMessage || ''}`,
                {
                    mutationError: formatErrorForLogging(error),
                    mutationKey: JSON.stringify(mutation.options.mutationKey),
                },
            )
        },
    }),
})

export const apiQueryClient = createClient(apiFetchClient)
