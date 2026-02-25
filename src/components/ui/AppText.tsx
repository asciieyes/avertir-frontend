import { ReactNode } from 'react'
import { StyleSheet, Text } from 'react-native'
import { StylesParameters, useStyles } from '@/lib/styles'

export interface AppTextProps {
    children: ReactNode
    variant?: 'headingLevel1' | 'body'
}

export function AppText(props: AppTextProps) {
    const { children, variant = 'body' } = props

    const styles = useStyles(stylesheet)

    return <Text style={{ ...styles.textBase, ...styles[variant] }}>{children}</Text>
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
