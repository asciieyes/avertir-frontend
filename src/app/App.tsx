import { SafeAreaProvider } from 'react-native-safe-area-context'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AppThemeContextProvider } from '@/shared/theme'
import { useAppFonts } from '@/shared/fonts'
import { Navigation } from '@/app/utils/navigation/initialize'

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 2,
            throwOnError(error) {
                // Log errors here
                console.error(error)
                return false
            },
        },
    },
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
