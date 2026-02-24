import { createStaticNavigation, StaticParamList } from '@react-navigation/native'
import { createBlankStackNavigator } from 'react-native-screen-transitions/blank-stack'
import { onboardingNavigator } from '@/modules/onboarding'
import { NAVIGATOR_NAMES } from './constants'

const RootStack = createBlankStackNavigator({
    screens: {
        [NAVIGATOR_NAMES.ONBOARDING]: onboardingNavigator,
    },
})

export const Navigation = createStaticNavigation(RootStack)

type RootStackParamList = StaticParamList<typeof RootStack>

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList {}
    }
}
