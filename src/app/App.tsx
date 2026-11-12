import { useFonts } from 'expo-font'
import { useEffect } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { QueryClientProvider } from '@tanstack/react-query'

import { FONTS } from '@/ui-kit/tokens'
import { AppThemeContextProvider } from '@/ui-kit/theme'

import { queryClient } from '@/core/api'

import { usePushTokenRefresh } from '@/features/push-token-refresh'

import { Navigation } from '@/app/navigation'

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
