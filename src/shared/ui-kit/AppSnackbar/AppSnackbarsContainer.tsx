import { AppSnackbar, AppSnackbarPayload } from './AppSnackbar'

interface AppSnackbarsContainerProps {
    snackbars: AppSnackbarPayload[]
    onClose(snackbarId: number): void
}

export function AppSnackbarsContainer({
    snackbars,
    onClose,
}: AppSnackbarsContainerProps) {
    return (
        <>
            {snackbars.map(snackbar => (
                <AppSnackbar
                    {...snackbar}
                    key={snackbar.id}
                    onClose={() => onClose(snackbar.id)}
                />
            ))}
        </>
    )
}
