import { StylesParameters, useStyles } from '@/lib/styles'
import { ReactNode } from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'
import { AppText } from '../AppText'

interface AppButtonProps {
    children: ReactNode
    disabled?: boolean
    onPress?: VoidFunction
}

export function AppButton(props: AppButtonProps) {
    const styles = useStyles(stylesheet)

    return (
        <Pressable
            style={({ pressed }) => ({
                ...styles.button,
                ...(pressed ? styles.buttonPressed : {}),
                ...(props.disabled ? styles.buttonDisabled : {}),
            })}
            disabled={props.disabled}
            onPress={props.onPress}
        >
            <AppText>
                <Text
                    style={{
                        ...styles.buttonText,
                        ...(props.disabled ? styles.buttonTextDisabled : {}),
                    }}
                >
                    {props.children}
                </Text>
            </AppText>
        </Pressable>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        button: {
            backgroundColor: theme.colors.backgroundContrast,
            paddingInline: 10,
            paddingBlock: 12,
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            borderRadius: 10,
            gap: 8,
            alignSelf: 'flex-start',
        },

        buttonPressed: {
            opacity: 0.7,
        },

        buttonDisabled: {
            backgroundColor: theme.colors.backgroudSecondary,
        },

        buttonText: {
            fontSize: 14,
            color: theme.colors.textPrimaryInverse,
            fontFamily: theme.fonts.primaryBold,
        },

        buttonTextDisabled: {
            color: theme.colors.textSecondary,
            fontFamily: theme.fonts.primaryRegular,
        },
    })
