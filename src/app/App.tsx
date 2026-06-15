import { SafeAreaProvider } from 'react-native-safe-area-context'
import {
    MutationCache,
    QueryCache,
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query'
import { AppThemeContextProvider } from '@/shared/theme'
import { useAppFonts } from '@/shared/fonts'
import { Navigation } from '@/app/utils/navigation/initialize'
import { formatErrorForLogging, Logger } from '@/shared/logging'
import { AppLoggingAttributes } from '@/app/utils/logging'

const logger = new Logger<AppLoggingAttributes>('app')

const queryClient = new QueryClient({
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

export default function App() {
    const { areFontsLoaded } = useAppFonts()

    if (!areFontsLoaded) {
        return <></>
    }

    return (
        <SafeAreaProvider>
            <AppThemeContextProvider>
                <QueryClientProvider client={queryClient}>
                    <Navigation />
                </QueryClientProvider>
            </AppThemeContextProvider>
        </SafeAreaProvider>
    )
}
