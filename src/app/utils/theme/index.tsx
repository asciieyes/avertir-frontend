import { createContext, ReactNode, useContext } from 'react'
import { NORMAL_LIGHT_THEME } from '@/ui-kit/tokens'
import { AppThemeContextData } from './types'

export { AppTheme } from './types'

export const AppThemeContext = createContext<AppThemeContextData | undefined>(
    undefined,
)

export function AppThemeContextProvider({ children }: { children: ReactNode }) {
    return (
        <AppThemeContext value={{ theme: NORMAL_LIGHT_THEME }}>
            {children}
        </AppThemeContext>
    )
}

export function useAppTheme() {
    const context = useContext(AppThemeContext)

    if (!context) {
        throw new Error(
            'Theme is not available. Check that the AppThemeContextProvider is the parent',
        )
    }

    return context
}
