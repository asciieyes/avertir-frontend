import type { Meta, StoryObj } from '@storybook/react-native'
import { ComponentProps, useState } from 'react'
import { CITIES, DISTRICTS } from '@/core/address'
import { AddressSelect } from './AddressSelect'

const meta: Meta<typeof AddressSelect> = {
    component: AddressSelect,
    render: function Render(args: ComponentProps<typeof AddressSelect>) {
        const [value, setValue] = useState(args.value)

        return <AddressSelect {...args} value={value} onValueChange={setValue} />
    },
}

export default meta

type Story = StoryObj<typeof AddressSelect>

export const Default: Story = {
    args: {
        placeholder: 'Address *',
        value: null,
        searchOptions: {
            city: CITIES.BELGRADE,
            district: DISTRICTS.BELGRADE_RAKOVICA,
            neighborhood: null,
        },
    },
}

export const Disabled: Story = {
    args: {
        placeholder: 'Address (select district)',
        value: null,
        searchOptions: null,
        isDisabled: true,
    },
}
