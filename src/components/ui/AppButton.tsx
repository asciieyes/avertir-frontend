import { StylesParameters, useStyles } from '@/lib/styles'
import { ReactNode } from 'react'
import { Pressable, PressableProps, StyleSheet, Text, ViewStyle } from 'react-native'
import { AppText } from './AppText'
import { Link } from '@react-navigation/native'

interface AppButtonProps extends PressableProps {
    children: ReactNode
    style?: ViewStyle
    link?: {
        screen: string
    }
    onPress?: VoidFunction
}

export function AppButton({
    children,
    style,
    disabled,
    link,
}: AppButtonProps) {
    const styles = useStyles(stylesheet)

    const Component = !!link ? Link : Pressable

    return (
        <Component
            style={({ pressed }) => ({
                ...styles.button,
                ...(pressed ? styles.buttonPressed : {}),
                ...(disabled ? styles.buttonDisabled : {}),
                ...style,
            })}
            disabled={disabled}
            screen={link?.screen}
            params={{}}
        >
            <AppText>
                <Text
                    style={{
                        ...styles.buttonText,
                        ...(disabled ? styles.buttonTextDisabled : {}),
                    }}
                >
                    {children}
                </Text>
            </AppText>
        </Component>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        button: {
            backgroundColor: theme.colors.backgroundContrast,
            paddingInline: 10,
            paddingBlock: 12,
            flexDirection: 'row',
            justifyContent: 'center',
            borderRadius: 10,
            gap: 8,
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
