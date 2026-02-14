import { AppTheme, useAppTheme } from '@/modules/theme'
import { useMemo } from 'react'
import { StyleSheet } from 'react-native'

export interface StylesParameters {
    theme: AppTheme
}

/**
 * Creates styles that change based on parameteres like theme
 */
export function useStyles<TStyles extends StyleSheet.NamedStyles<TStyles>>(
    createStyles: (parameteres: StylesParameters) => TStyles,
) {
    const { theme } = useAppTheme()
    const computedStyles = useMemo(() => createStyles({ theme }), [theme])

    return computedStyles
}
