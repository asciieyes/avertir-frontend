import { createContext, ReactNode, useContext } from 'react'
import { SUISSE_INTL_BOLD, SUISSE_INTL_REGULAR } from './fonts'

export const APP_THEME = {
    colors: {
        background: '#FFFFFF',
        backgroundGlass: 'rgba(256,256,256,0.4)',
        textPrimary: '#000000',
        textPrimaryInverse: '#FFFFFF',
        textSecondary: '#8C8C8C',
        brandPrimary: '#EA2966',
        brandSecondary: '#7588FF',
        critical: '#EA3A49',
    },
    fonts: {
        primaryRegular: SUISSE_INTL_REGULAR,
        primaryBold: SUISSE_INTL_BOLD,
    },
}

export type AppTheme = typeof APP_THEME

export interface AppThemeContextData {
    theme: AppTheme
}

export const AppThemeContext = createContext<AppThemeContextData | undefined>(
    undefined,
)

export function AppThemeContextProvider({ children }: { children: ReactNode }) {
    return <AppThemeContext value={{ theme: APP_THEME }}>{children}</AppThemeContext>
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
