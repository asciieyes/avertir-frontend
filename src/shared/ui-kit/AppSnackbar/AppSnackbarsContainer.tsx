import { AppSnackbar, AppSnackbarPayload } from './AppSnackbar'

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
                {...lastSnackbar}
                onClose={() => onClose(lastSnackbar.id)}
            />
        )
    )
}
