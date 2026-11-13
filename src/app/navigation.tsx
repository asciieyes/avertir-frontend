import { createStaticNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { NAVIGATOR_NAMES } from '@/shared/page-names'

import { RootLayout } from '@/app/layouts/RootLayout'
import { onboardingNavigator } from '@/app/pages/onboarding'
import { homeNavigator } from '@/app/pages/home'

const RootStack = createNativeStackNavigator({
    screens: {
        [NAVIGATOR_NAMES.ONBOARDING]: onboardingNavigator,
        [NAVIGATOR_NAMES.HOME]: homeNavigator,
    },
    screenOptions: { headerShown: false },
    layout: RootLayout,
})

export const Navigation = createStaticNavigation(RootStack)

type RootStackType = typeof RootStack

declare module '@react-navigation/native' {
    interface RootNavigator extends RootStackType {}
}
