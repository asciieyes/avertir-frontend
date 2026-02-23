import { WelcomePage, AddressSetupPage } from '@/modules/onboarding'
import { createStaticNavigation, StaticParamList } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { PAGE_NAMES } from './constants'

const RootStack = createNativeStackNavigator({
    screens: {
        [PAGE_NAMES.WELCOME]: {
            screen: WelcomePage,
            options: {
                headerShown: false,
            },
        },

        [PAGE_NAMES.ADDRESS_SETUP]: {
            screen: AddressSetupPage,
            options: {
                headerShown: false,
            },
        },
    },
})

export const Navigation = createStaticNavigation(RootStack)

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
