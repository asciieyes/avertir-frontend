import { createBlankStackNavigator } from 'react-native-screen-transitions/react-navigation'
import Transition from 'react-native-screen-transitions'
import { PAGE_NAMES } from '@/shared/page-names'
import { HomePage } from '@/features/home'

export const homeNavigator = createBlankStackNavigator({
    screens: {
        [PAGE_NAMES.HOME]: {
            screen: HomePage,
            options: {
                ...Transition.Presets.ZoomIn(),
                gestureEnabled: false,
            },
        },
    },
    initialRouteName: PAGE_NAMES.HOME,
})
