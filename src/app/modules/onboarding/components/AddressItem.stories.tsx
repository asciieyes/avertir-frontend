import type { Meta, StoryObj } from '@storybook/react-native'
import { AddressItem } from './AddressItem'

const meta: Meta<typeof AddressItem> = {
    component: AddressItem,
}

export default meta

type Story = StoryObj<typeof AddressItem>

export const Default: Story = {
    args: {
        address: {
            city: 'Seoul',
            country: 'South Korea',
            id: '1',
            street: 'Sajik-ro',
            addressNumber: '161',
            postcode: '〒03045',
        },
        isSelected: false,
    },
}
