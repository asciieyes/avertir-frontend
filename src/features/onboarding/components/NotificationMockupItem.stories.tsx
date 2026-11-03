import type { Meta, StoryObj } from '@storybook/react-native'
import { NotificationMockupItem } from './NotificationMockupItem'

const meta: Meta<typeof NotificationMockupItem> = {
    component: NotificationMockupItem,
}

export default meta

type Story = StoryObj<typeof NotificationMockupItem>

export const Default: Story = {
    args: {
        title: 'Water outage on Podujevska 5',
        description: 'Today from 12:00 to 15:00',
        timestamp: '11:50',
    },
}

export const LongTitle: Story = {
    args: {
        title: 'Planned power outage on Bulevar kralja Aleksandra 73',
        description: 'Today from 12:00 to 15:00 in multiple streets around the area',
        timestamp: '11:50',
    },
}
