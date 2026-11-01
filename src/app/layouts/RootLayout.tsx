import { ReactNode } from 'react'
import { SnackbarsView } from '@/core/snackbars'

export function RootLayout({ children }: { children: ReactNode }) {
    return (
        <>
            {children}

            <SnackbarsView />
        </>
    )
}
