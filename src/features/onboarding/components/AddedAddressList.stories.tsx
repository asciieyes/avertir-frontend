import type { Meta, StoryObj } from '@storybook/react-native'
import { useState } from 'react'
import { View } from 'react-native'
import { Address, CITIES, COUNTRIES } from '@/core/address'
import { AppButton } from '@/ui-kit/AppButton'
import { AppText } from '@/ui-kit/AppText'
import { AddedAddressList } from './AddedAddressList'

function createTestAddress(index: number): Address {
    return {
        id: `address-${index}`,
        city: CITIES.BELGRADE,
        country: COUNTRIES.SERBIA,
        district: 'Novi Beograd',
        street: 'Bulevar Mihajla Pupina',
        addressNumber: String(index),
    }
}

function Render() {
    const [addresses, setAddresses] = useState<Address[]>([])
    const [nextIndex, setNextIndex] = useState(1)

    function addAddress() {
        setAddresses([...addresses, createTestAddress(nextIndex)])
        setNextIndex(nextIndex + 1)
    }

    return (
        <View style={{ height: 620 }}>
            <View style={{ gap: 16, marginBottom: 20 }}>
                <AppText variant="headingLevel1">Address list</AppText>
                <View style={{ height: 220, backgroundColor: '#00000010' }} />
            </View>

            <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                <AddedAddressList
                    addresses={addresses}
                    onRemove={addressId =>
                        setAddresses(addresses.filter(({ id }) => id !== addressId))
                    }
                />

                <AppButton onPress={addAddress}>Add test address</AppButton>
            </View>
        </View>
    )
}

const meta: Meta<typeof AddedAddressList> = {
    component: AddedAddressList,
    render: Render,
}

export default meta

type Story = StoryObj<typeof AddedAddressList>

export const InPageLayout: Story = {}
