import type { Meta, StoryObj } from '@storybook/react-native'
import { AppButton } from './index'

const meta: Meta<typeof AppButton> = {
    component: AppButton,
}

export default meta

type Story = StoryObj<typeof AppButton>

export const Default: Story = {
    args: {
        children: 'Button',
        isDisabled: false,
        isLoading: false,
    },
}

export const Outlined: Story = {
    args: {
        children: 'Button',
        variant: 'outlined',
        isLoading: false,
    },
}

export const OutlinedSmall: Story = {
    args: {
        children: 'Button',
        variant: 'outlined',
        size: 'small',
    },
}

export const OutlinedDisabled: Story = {
    args: {
        children: 'Button',
        variant: 'outlined',
        size: 'small',
        isDisabled: true,
    },
}
