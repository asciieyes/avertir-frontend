import { City } from '@/lib/frontend-api-client'
import { StaticScreenProps } from '@react-navigation/native'
import { Text } from 'react-native'

export type AddressSetupPageParams = {
    city: string
}

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    return <Text>{route.params.city}</Text>
}
