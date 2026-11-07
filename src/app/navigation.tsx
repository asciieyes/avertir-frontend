import { createStaticNavigation } from '@react-navigation/native'
import { createBlankStackNavigator } from 'react-native-screen-transitions/react-navigation'
import { RootLayout } from '@/app/layouts/RootLayout'
import { onboardingNavigator } from '@/app/pages/onboarding'
import { homeNavigator } from '@/app/pages/home'
import { NAVIGATOR_NAMES } from '@/shared/page-names'

const RootStack = createBlankStackNavigator({
    screens: {
        [NAVIGATOR_NAMES.ONBOARDING]: onboardingNavigator,
        [NAVIGATOR_NAMES.HOME]: homeNavigator,
    },
    layout: RootLayout,
})

export const Navigation = createStaticNavigation(RootStack)

type RootStackType = typeof RootStack;

declare module '@react-navigation/native' {
  interface RootNavigator extends RootStackType {}
}
