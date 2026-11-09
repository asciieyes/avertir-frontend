import type { Meta, StoryObj } from '@storybook/react-native'
import { ComponentProps, useState } from 'react'
import { AppSelect, AppSelectOption } from './index'

const meta: Meta<typeof AppSelect> = {
    component: AppSelect,
    render: function Render(args: ComponentProps<typeof AppSelect>) {
        const [value, setValue] = useState(args.value)

        return <AppSelect {...args} value={value} onValueChange={setValue} />
    },
}

export default meta

type Story = StoryObj<typeof AppSelect>

const DISTRICT_OPTIONS: AppSelectOption[] = [
    { value: 'district-1', label: 'District 1' },
    { value: 'district-2', label: 'District 2' },
    { value: 'district-3', label: 'District 3' },
    { value: 'district-4', label: 'District 4' },
]

const MANY_OPTIONS: AppSelectOption[] = Array.from({ length: 30 }, (_, index) => ({
    value: `option-${index + 1}`,
    label: `Option ${index + 1}`,
}))

export const Placeholder: Story = {
    args: {
        placeholder: 'Opština *',
        options: DISTRICT_OPTIONS,
        value: null,
    },
}

export const WithValue: Story = {
    args: {
        placeholder: 'Opština *',
        options: DISTRICT_OPTIONS,
        value: 'district-2',
    },
}

export const LongValue: Story = {
    args: {
        placeholder: 'Opština *',
        options: [
            {
                value: 'long',
                label: 'Savski venac, Palilula, Stari grad, Novi Beograd, Zemun',
            },
        ],
        value: 'long',
    },
}

export const ManyOptions: Story = {
    args: {
        placeholder: 'Opština *',
        options: MANY_OPTIONS,
        value: null,
    },
}
