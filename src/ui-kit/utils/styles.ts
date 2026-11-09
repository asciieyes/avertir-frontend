import { useMemo } from 'react'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { AppTheme, useAppTheme } from '@/ui-kit/theme'

export interface StylesParameters {
    theme: AppTheme
}

export type NamedStyles<T> = {
    [P in keyof T]: ViewStyle | TextStyle | ImageStyle
}

/**
 * Creates styles that change based on parameteres like theme
 */
export function useStyles<TStyles extends NamedStyles<TStyles>>(
    createStyles: (parameteres: StylesParameters) => TStyles,
) {
    const { theme } = useAppTheme()
    const computedStyles = useMemo(() => createStyles({ theme }), [theme])

    return computedStyles
}
