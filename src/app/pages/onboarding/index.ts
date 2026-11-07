import Transition from 'react-native-screen-transitions'
import { createBlankStackNavigator } from 'react-native-screen-transitions/react-navigation'
import { PAGE_NAMES } from '@/shared/page-names'
import {
    AddressSetupPage,
    OnboardingMainLayout,
    WelcomePage,
} from '@/features/onboarding'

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
    initialRouteName: PAGE_NAMES.WELCOME,
})
