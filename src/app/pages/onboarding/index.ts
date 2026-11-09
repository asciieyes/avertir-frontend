import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { PAGE_NAMES } from '@/shared/page-names'

import {
    AddressSetupPage,
    OnboardingMainLayout,
    WelcomePage,
} from '@/features/onboarding'

export const onboardingNavigator = createNativeStackNavigator({
    layout: OnboardingMainLayout,
    screens: {
        [PAGE_NAMES.WELCOME]: {
            screen: WelcomePage,
            options: {
                headerShown: false,
                presentation: 'transparentModal',
            },
        },

        [PAGE_NAMES.ADDRESS_SETUP]: {
            screen: AddressSetupPage,
            options: {
                headerShown: false,
                presentation: 'transparentModal',
                animation: 'fade_from_bottom',
            },
        },
    },
    initialRouteName: PAGE_NAMES.WELCOME,
})
