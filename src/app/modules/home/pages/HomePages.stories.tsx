import type { Meta, StoryObj } from '@storybook/react-native'
import { HomePage } from './HomePage'

const meta: Meta<typeof HomePage> = {
    component: HomePage,
}

export default meta

type Story = StoryObj<typeof HomePage>

export const Default: Story = {}
