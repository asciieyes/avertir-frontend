import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { PAGE_NAMES } from '@/shared/page-names'

import { IncidentDetailsPage } from '@/features/incident-details'

export const incidentDetailsNavigator = createNativeStackNavigator({
    screens: {
        [PAGE_NAMES.INCIDENT_DETAILS]: {
            screen: IncidentDetailsPage,
            options: {
                headerShown: false,
            },
        },
    },
    initialRouteName: PAGE_NAMES.INCIDENT_DETAILS,
})
