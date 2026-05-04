import { StyleSheet, View } from 'react-native'
import { AppSnackbar, AppSnackbarPayload } from './AppSnackbar'
import { StylesParameters, useStyles } from '@/shared/styles'

interface AppSnackbarsContainerProps {
    snackbars: AppSnackbarPayload[]
    onClose(snackbarId: number): void
}

export function AppSnackbarsContainer({
    snackbars,
    onClose,
}: AppSnackbarsContainerProps) {
    const lastSnackbar = snackbars.at(-1)

    return (
        lastSnackbar && (
            <AppSnackbar
                id={lastSnackbar.id}
                text={lastSnackbar.text}
                variant={lastSnackbar.variant}
                onClose={() => onClose(lastSnackbar.id)}
            />
        )
    )
}
