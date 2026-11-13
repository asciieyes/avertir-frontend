import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { PAGE_NAMES } from '@/shared/page-names'

import { HomePage } from '@/features/home'

export const homeNavigator = createNativeStackNavigator({
    screens: {
        [PAGE_NAMES.HOME]: {
            screen: HomePage,
            options: {
                animation: 'simple_push',
                headerShown: false,
            },
        },
    },
    initialRouteName: PAGE_NAMES.HOME,
})
