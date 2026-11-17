import { useFonts } from 'expo-font'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { QueryClientProvider } from '@tanstack/react-query'

import { FONTS } from '@/ui-kit/tokens'
import { AppThemeContextProvider } from '@/ui-kit/theme'

import { queryClient } from '@/core/api'

import { usePushTokenRefresh } from '@/features/device-info-sync'

import { Navigation } from '@/app/navigation'

export default function App() {
    const [areFontsLoaded] = useFonts(FONTS)

    usePushTokenRefresh(queryClient)

    if (!areFontsLoaded) {
        return <></>
    }

    return (
        <SafeAreaProvider>
            <StatusBar style="dark" />
            <AppThemeContextProvider>
                <QueryClientProvider client={queryClient}>
                    <Navigation />
                </QueryClientProvider>
            </AppThemeContextProvider>
        </SafeAreaProvider>
    )
}
