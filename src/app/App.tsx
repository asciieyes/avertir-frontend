import { useFonts } from 'expo-font'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { QueryClientProvider } from '@tanstack/react-query'
import { FONTS } from '@/ui-kit/tokens'
import { AppThemeContextProvider } from '@/ui-kit/theme'
import { Navigation } from '@/app/utils/navigation/initialize'
import { usePushTokenRefresh } from '@/app/modules/push-notifications'
import { queryClient } from '@/app/utils/api'
import { useEffect } from 'react'

export default function App() {
    const [areFontsLoaded] = useFonts(FONTS)

    const { refreshPushToken } = usePushTokenRefresh(queryClient)

    useEffect(() => {
        refreshPushToken()
    }, [])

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
