import { View } from 'react-native'
import { type Preview } from '@storybook/react-native'
import { AppThemeContextProvider } from '../src/modules/theme'

const preview: Preview = {
    parameters: {},
    decorators: [
        // Here we're adding a container with 16px padding.
        // add this 👇
        Story => (
            <AppThemeContextProvider>
                <View
                    style={{
                        padding: 16,
                        display: 'flex',
                        alignItems: 'stretch',
                        flex: 1,
                        width: 320,
                        alignSelf: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Story />
                </View>
            </AppThemeContextProvider>
        ),
    ],
}

export default preview
