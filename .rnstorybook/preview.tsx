import { QueryClientProvider } from '@tanstack/react-query'
import { useFonts } from 'expo-font'
import { View } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { type Preview } from '@storybook/react-native'
import { FONTS } from '@/ui-kit/tokens'
import { AppThemeContextProvider } from '@/ui-kit/theme'
import { queryClient } from '@/core/api'

const preview: Preview = {
    parameters: {},
    decorators: [
        Story => {
            useFonts(FONTS)

            return (
                <SafeAreaProvider>
                    <QueryClientProvider client={queryClient}>
                        <AppThemeContextProvider>
                            <View
                                style={{
                                    padding: 16,
                                    display: 'flex',
                                    alignItems: 'stretch',
                                    flex: 1,
                                    width: 370,
                                    borderColor: '#00000040',
                                    borderRadius: 14,
                                    borderWidth: 1,
                                    alignSelf: 'center',
                                }}
                            >
                                <Story />
                            </View>
                        </AppThemeContextProvider>
                    </QueryClientProvider>
                </SafeAreaProvider>
            )
        },
    ],
}

export default preview
