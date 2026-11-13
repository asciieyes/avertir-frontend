import type { Meta, StoryObj } from '@storybook/react-native'

import { AppTextInput } from './AppTextInput'

const meta: Meta<typeof AppTextInput> = {
    component: AppTextInput,
}

export default meta

type Story = StoryObj<typeof AppTextInput>

export const Default: Story = {
    args: {
        placeholder: 'Address *',
        isDisabled: false,
    },
}

export const Disabled: Story = {
    args: {
        placeholder: 'Address (select district)',
        isDisabled: true,
    },
}
