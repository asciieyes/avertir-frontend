import { StaticScreenProps } from '@react-navigation/native'
import { OnboardingMainLayout } from '../layouts/MainLayout'
import { Text } from 'react-native'

export type AddressSetupPageParams = {
    city: string
}

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    return (
        <OnboardingMainLayout>
            <Text>{route.params.city}</Text>
        </OnboardingMainLayout>
    )
}
