import type { Meta, StoryObj } from '@storybook/react-native'
import { CITIES, COUNTRIES } from '@/core/address'
import { AddedAddressItem } from './AddedAddressItem'

const meta: Meta<typeof AddedAddressItem> = {
    component: AddedAddressItem,
}

export default meta

type Story = StoryObj<typeof AddedAddressItem>

export const Default: Story = {
    args: {
        address: {
            id: 'address-1',
            city: CITIES.BELGRADE,
            country: COUNTRIES.SERBIA,
            district: 'Rakovica',
            street: 'Borska',
            addressNumber: '8',
        },
    },
}

export const LongLabel: Story = {
    args: {
        address: {
            id: 'address-2',
            city: CITIES.BELGRADE,
            country: COUNTRIES.SERBIA,
            district: 'Novi Beograd',
            street: 'Bulevar Mihajla Pupina i Milutina Milankovića',
            addressNumber: '165a',
        },
    },
}
