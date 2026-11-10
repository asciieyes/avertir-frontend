import type { Meta, StoryObj } from '@storybook/react-native'
import { ComponentProps, useState } from 'react'
import { View } from 'react-native'
import { Address, CITIES } from '@/core/address'
import { AppText } from '@/ui-kit/AppText'
import { AddressFormView } from './AddressFormView'

const meta: Meta<typeof AddressFormView> = {
    component: AddressFormView,
    render: function Render(args: ComponentProps<typeof AddressFormView>) {
        const [addedAddresses, setAddedAddresses] = useState<Address[]>([])

        return (
            <View style={{ gap: 16 }}>
                <AddressFormView
                    {...args}
                    onAdd={address => setAddedAddresses([...addedAddresses, address])}
                />

                {addedAddresses.map(address => (
                    <AppText key={address.id}>{JSON.stringify(address)}</AppText>
                ))}
            </View>
        )
    },
}

export default meta

type Story = StoryObj<typeof AddressFormView>

export const Belgrade: Story = {
    args: {
        city: CITIES.BELGRADE,
    },
}

export const Amsterdam: Story = {
    args: {
        city: CITIES.AMSTERDAM,
    },
}
