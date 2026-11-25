import { createStaticNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { NAVIGATOR_NAMES } from '@/shared/page-names'

import { RootLayout } from '@/app/layouts/RootLayout'
import { onboardingNavigator } from '@/app/pages/onboarding'
import { homeNavigator } from '@/app/pages/home'
import { incidentDetailsNavigator } from '@/app/pages/incident-details'

const RootStack = createNativeStackNavigator({
    screens: {
        [NAVIGATOR_NAMES.ONBOARDING]: onboardingNavigator,
        [NAVIGATOR_NAMES.HOME]: homeNavigator,
        [NAVIGATOR_NAMES.INCIDENT_DETAILS]: incidentDetailsNavigator,
    },
    screenOptions: { headerShown: false },
    layout: RootLayout,
})

export const Navigation = createStaticNavigation(RootStack)

type RootStackType = typeof RootStack

declare module '@react-navigation/native' {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- Valid code from docs
    interface RootNavigator extends RootStackType {}
}
