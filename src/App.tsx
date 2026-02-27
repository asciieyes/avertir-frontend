import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useAppFonts, AppThemeContextProvider } from '@/modules/theme'
import { Navigation } from '@/lib/navigation/initialize'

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
        <>
            <AppThemeContextProvider>
                <QueryClientProvider client={queryClient}>
                    <Navigation />
                </QueryClientProvider>
            </AppThemeContextProvider>
        </>
    )
}
