import { ReactNode } from 'react'
import { SnackbarsView } from '@/app/modules/snackbars'

export function RootLayout({ children }: { children: ReactNode }) {
    return (
        <>
            {children}

            <SnackbarsView />
        </>
    )
}
