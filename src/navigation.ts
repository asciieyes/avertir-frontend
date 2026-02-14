import { createStaticNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { WelcomePage } from '@/modules/core/onboarding/pages/WelcomePage'

const RootStack = createNativeStackNavigator({
    screens: {
        Welcome: {
            screen: WelcomePage,
            options: {
                headerShown: false,
            },
        },
    },
})

export const Navigation = createStaticNavigation(RootStack)
