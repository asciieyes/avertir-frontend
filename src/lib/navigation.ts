import { createStaticNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { WelcomePage } from '@/modules/onboarding'

export const PAGE_NAMES = {
    WELCOME: 'welcome',
}

export type PageName = typeof PAGE_NAMES[keyof typeof PAGE_NAMES]

const RootStack = createNativeStackNavigator({
    screens: {
        [PAGE_NAMES.WELCOME]: {
            screen: WelcomePage,
            options: {
                headerShown: false,
            },
        },
    },
})

export const Navigation = createStaticNavigation(RootStack)
