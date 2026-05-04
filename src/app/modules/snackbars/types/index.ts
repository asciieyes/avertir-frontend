import { AppSnackbarPayload } from "@/shared/ui-kit/AppSnackbar/AppSnackbar";

export type CreateSnackbarPayload = Omit<AppSnackbarPayload, 'id'>
