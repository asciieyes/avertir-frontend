import { createBlankStackNavigator } from 'react-native-screen-transitions/blank-stack'
import Transition from 'react-native-screen-transitions'
import { PAGE_NAMES } from '@/app/utils/navigation'
import { HomePage } from './pages/HomePage'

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
