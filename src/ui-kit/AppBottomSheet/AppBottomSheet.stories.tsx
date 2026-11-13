import type { Meta, StoryObj } from '@storybook/react-native'
import { useState } from 'react'
import { AppButton } from '@/ui-kit/AppButton'
import { AppText } from '@/ui-kit/AppText'
import { AppBottomSheet } from './index'

const meta: Meta<typeof AppBottomSheet> = {
    component: AppBottomSheet,
}

export default meta

type Story = StoryObj<typeof AppBottomSheet>

export const Default: Story = {
    render: function Render() {
        const [isOpen, setIsOpen] = useState(false)

        return (
            <>
                <AppButton onPress={() => setIsOpen(true)}>Open sheet</AppButton>

                <AppBottomSheet isOpen={isOpen} onClose={() => setIsOpen(false)}>
                    <AppText>Sheet content</AppText>
                </AppBottomSheet>
            </>
        )
    },
}
