import type { Meta, StoryObj } from '@storybook/react-native'
import { AppSnackbar } from './AppSnackbar'

const meta: Meta<typeof AppSnackbar> = {
    component: AppSnackbar,
}

export default meta

type Story = StoryObj<typeof AppSnackbar>

export const Default: Story = {
    args: {
        variant: 'critical',
        text: 'Error occurred',
        durationMilliseconds: 4000,
    },
}
