import Transition from 'react-native-screen-transitions'
import { createBlankStackNavigator } from 'react-native-screen-transitions/blank-stack'
import { OnboardingMainLayout } from './layouts/MainLayout'
import { PAGE_NAMES } from '@/app/utils/navigation'
import { WelcomePage } from './pages/WelcomePage'
import { AddressSetupPage } from './pages/AddressSetupPage'

export const onboardingNavigator = createBlankStackNavigator({
    layout: OnboardingMainLayout,
    screens: {
        [PAGE_NAMES.WELCOME]: {
            screen: WelcomePage,
        },

        [PAGE_NAMES.ADDRESS_SETUP]: {
            screen: AddressSetupPage,
            options: {
                ...Transition.Presets.SlideFromBottom(),
                gestureEnabled: false,
            },
        },
    },
    initialRouteName: PAGE_NAMES.ADDRESS_SETUP,
})
