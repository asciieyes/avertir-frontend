import { View } from 'react-native'
import { type Preview } from '@storybook/react-native'
import { AppThemeContextProvider } from '@/shared/theme'
import { useAppFonts } from '@/shared/fonts'

const preview: Preview = {
    parameters: {},
    decorators: [
        Story => {
            useAppFonts()

            return (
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
            )
        },
    ],
}

export default preview
