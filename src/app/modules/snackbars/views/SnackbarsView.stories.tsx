import type { Meta, StoryObj } from '@storybook/react-native'
import { AppButton } from '@/shared/ui-kit/AppButton'
import { SnackbarsView } from './SnackbarsView'
import { useSnackbarsStore } from '../stores'
import { CreateSnackbarPayload } from '../types'

const meta: Meta<typeof SnackbarsView> = {
    component: SnackbarsView,
}

export default meta

type Story = StoryObj<CreateSnackbarPayload>

export const Default: Story = {
    args: {
        variant: 'critical',
        text: 'Error occurred',
        durationMilliseconds: 4000,
    },

    render(args) {
        const showSnackbar = useSnackbarsStore(state => state.showSnackbar)

        return (
            <div style={{ padding: 24 }}>
                <AppButton onPress={() => showSnackbar({ ...args })}>
                    Show snackbar
                </AppButton>

                <SnackbarsView />
            </div>
        )
    },
}
