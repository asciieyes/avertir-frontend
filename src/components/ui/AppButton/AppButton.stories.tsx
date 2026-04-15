import type { Meta, StoryObj } from '@storybook/react-native'
import { AppButton } from './index'
import { AppThemeContextProvider } from '@/modules/theme'
import { View } from 'react-native'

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
    render: args => (
        <AppThemeContextProvider>
            <View style={{ width: 300, marginInline: 'auto', padding: 10 }}>
            <AppButton {...args}></AppButton>
            </View>
        </AppThemeContextProvider>
    ),
}
