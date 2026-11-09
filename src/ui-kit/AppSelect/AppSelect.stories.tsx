import type { Meta, StoryObj } from '@storybook/react-native'
import { AppSelect } from './index'

const meta: Meta<typeof AppSelect> = {
    component: AppSelect,
}

export default meta

type Story = StoryObj<typeof AppSelect>

export const Placeholder: Story = {
    args: {
        placeholder: 'Opština *',
    },
}

export const WithValue: Story = {
    args: {
        placeholder: 'Opština *',
        value: 'Rakovica',
    },
}

export const LongValue: Story = {
    args: {
        placeholder: 'Opština *',
        value: 'Savski venac, Palilula, Stari grad, Novi Beograd, Zemun',
    },
}
