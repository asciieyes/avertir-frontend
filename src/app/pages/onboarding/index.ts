import Transition from 'react-native-screen-transitions'
import { createBlankStackNavigator } from 'react-native-screen-transitions/blank-stack'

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
            initialParams: { city: 'BELGRADE' } // mock, remove FIXME
        },
    },
    initialRouteName: PAGE_NAMES.ADDRESS_SETUP, // mock, remove FIXME
})
