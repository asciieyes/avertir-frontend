import { createStaticNavigation, StaticParamList } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { AddressSetupPage, WelcomePage } from '@/modules/onboarding'
import { PAGE_NAMES } from './constants'

const RootStack = createNativeStackNavigator({
    screens: {
        [PAGE_NAMES.WELCOME]: {
            screen: WelcomePage,
            options: { headerShown: false, animation: 'slide_from_right' },
        },

        [PAGE_NAMES.ADDRESS_SETUP]: {
            screen: AddressSetupPage,
            options: { headerShown: false, animation: 'slide_from_bottom' },
        },
    },
})

export const Navigation = createStaticNavigation(RootStack)

type RootStackParamList = StaticParamList<typeof RootStack>

declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList {}
    }
}
