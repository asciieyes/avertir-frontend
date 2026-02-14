import { ReactNode } from 'react'
import { StyleSheet, Text } from 'react-native'
import { StylesParameters, useStyles } from '@/utils/styles'

export function AppText({ children }: { children: ReactNode }) {
    const styles = useStyles(stylesheet)

    return <Text style={styles.text}>{children}</Text>
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        text: {
            fontFamily: theme.fonts.primaryRegular,
            fontSize: 14,
        }
    })
