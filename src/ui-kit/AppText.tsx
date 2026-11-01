import { ReactNode } from 'react'
import { StyleProp, StyleSheet, Text, TextProps, TextStyle } from 'react-native'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

export interface AppTextProps extends TextProps {
    children: ReactNode
    variant?: 'headingLevel1' | 'body'
    style?: StyleProp<TextStyle>
}

export function AppText(props: AppTextProps) {
    const { children, variant = 'body', style: styleOverrides, ...otherProps } = props

    const styles = useStyles(stylesheet)

    return (
        <Text
            style={[styles.textBase, styles[variant], styleOverrides]}
            {...otherProps}
        >
            {children}
        </Text>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        textBase: {
            fontFamily: theme.fonts.primaryRegular,
        },

        headingLevel1: {
            fontFamily: theme.fonts.primaryBold,
            fontSize: 34,
            lineHeight: 34,
        },

        body: {
            fontSize: 14,
            lineHeight: 18,
        },
    })
