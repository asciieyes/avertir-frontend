import type { Meta, StoryObj } from '@storybook/react-native'
import { NotificationsMockupView } from './NotificationsMockupView'

const meta: Meta<typeof NotificationsMockupView> = {
    component: NotificationsMockupView,
}

export default meta

type Story = StoryObj<typeof NotificationsMockupView>

export const Default: Story = {}
