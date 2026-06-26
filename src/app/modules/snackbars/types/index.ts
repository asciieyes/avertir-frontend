import { AppSnackbarPayload } from '@/ui-kit/AppSnackbar/AppSnackbar'

export type CreateSnackbarPayload = Omit<AppSnackbarPayload, 'id'>
