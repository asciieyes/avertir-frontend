import { useFonts } from 'expo-font'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import {
    MutationCache,
    QueryCache,
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query'
import { formatErrorForLogging } from '@/shared/logging'
import { FONTS } from '@/ui-kit/tokens'
import { AppThemeContextProvider } from '@/app/utils/theme'
import { Navigation } from '@/app/utils/navigation/initialize'
import { AppLogger } from '@/app/utils/logging'

const logger = new AppLogger('app')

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
    const [areFontsLoaded] = useFonts(FONTS)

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
