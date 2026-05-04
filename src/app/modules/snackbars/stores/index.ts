import { create } from 'zustand'
import { AppSnackbarPayload } from '@/shared/ui-kit/AppSnackbar/AppSnackbar'
import { CreateSnackbarPayload } from '../types'

export const useSnackbarsStore = create<{
    snackbars: AppSnackbarPayload[]

    showSnackbar(snackbar: CreateSnackbarPayload, hideAfterMilliseconds: number): void
    removeSnackbar(id: number): void
}>((set, get) => ({
    snackbars: [],

    showSnackbar(snackbar, hideAfterMilliseconds) {
        const state = get()
        const newSnackbar = {
            id: (state.snackbars.at(-1)?.id ?? 0) + 1,
            ...snackbar,
        }

        set(state => {
            return { snackbars: [...state.snackbars, newSnackbar] }
        })

        setTimeout(() => {
            state.removeSnackbar(newSnackbar.id)
        }, hideAfterMilliseconds)
    },

    removeSnackbar(id) {
        set(state => ({
            snackbars: state.snackbars.filter(snackbar => snackbar.id !== id),
        }))
    },
}))
