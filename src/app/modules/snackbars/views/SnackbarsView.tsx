import { AppSnackbarsContainer } from '@/shared/ui-kit/AppSnackbar/AppSnackbarsContainer'
import { useSnackbarsStore } from '../stores'

export function SnackbarsView() {
    const snackbars = useSnackbarsStore(state => state.snackbars)
    const removeSnackbar = useSnackbarsStore(state => state.removeSnackbar)

    return <AppSnackbarsContainer snackbars={snackbars} onClose={removeSnackbar} />
}
