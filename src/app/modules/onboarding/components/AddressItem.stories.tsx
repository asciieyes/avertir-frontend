import type { Meta, StoryObj } from '@storybook/react-native'
import { City, Country } from '@/core/address'
import { AddressItem } from './AddressItem'

const meta: Meta<typeof AddressItem> = {
    component: AddressItem,
}

export default meta

type Story = StoryObj<typeof AddressItem>

export const Default: Story = {
    args: {
        address: {
            city: City.AMSTERDAM,
            country: Country.NETHERLANDS,
            id: '1',
            street: 'Musemstraat',
            addressNumber: '161',
            postcode: '03045',
        },
        isSelected: false,
    },
}
