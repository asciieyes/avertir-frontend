import { createStaticNavigation, StaticParamList } from '@react-navigation/native'
import { createBlankStackNavigator } from 'react-native-screen-transitions/blank-stack'
import { RootLayout } from '@/app/layouts/RootLayout'
import { onboardingNavigator } from '@/app/modules/onboarding'
import { homeNavigator } from '@/app/modules/home'
import { NAVIGATOR_NAMES } from './constants'

const RootStack = createBlankStackNavigator({
    screens: {
        [NAVIGATOR_NAMES.ONBOARDING]: onboardingNavigator,
        [NAVIGATOR_NAMES.HOME]: homeNavigator,
    },
    layout: RootLayout,
})

export const Navigation = createStaticNavigation(RootStack)

type RootStackParamList = StaticParamList<typeof RootStack>

declare global {
    /* eslint-disable @typescript-eslint/no-namespace */
    namespace ReactNavigation {
        /* eslint-disable @typescript-eslint/no-empty-object-type */
        interface RootParamList extends RootStackParamList {}
    }
}
