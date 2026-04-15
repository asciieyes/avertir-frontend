import type { Meta, StoryObj } from '@storybook/react-native';
import { AppButton } from './index';
import { AppThemeContextProvider } from '@/modules/theme';

const meta: Meta<typeof AppButton> = {
  component: AppButton,
};

export default meta;

type Story = StoryObj<typeof AppButton>;

export const Default: Story = {
    args: {
        children: 'Button',
        disabled: false,
    },
    render: (args) => (
        <AppThemeContextProvider>
            <AppButton {...args}></AppButton>
        </AppThemeContextProvider>
    )
};
