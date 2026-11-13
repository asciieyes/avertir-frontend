import { ReactNode, useEffect } from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'
import { AppText } from '../AppText'
import Animated, {
    interpolate,
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useAppTheme } from '@/ui-kit/theme'
import { AppSpinner } from '../AppSpinner'

interface AppButtonProps {
    children: ReactNode
    variant?: 'filled' | 'outlined'
    size?: 'medium' | 'small'
    isDisabled?: boolean
    isLoading?: boolean
    onPress?: VoidFunction
}

export function AppButton({
    children,
    variant = 'filled',
    size = 'medium',
    isDisabled,
    isLoading,
    onPress,
}: AppButtonProps) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()

    const baseStyles = StyleSheet.flatten([
        styles.button,
        size === 'small' && styles.buttonSmall,
        size === 'medium' && styles.buttonMedium,
        variant === 'outlined' && styles.buttonOutlined,
        variant === 'filled' && styles.buttonFilled,
        isDisabled && variant === 'filled' && styles.buttonFilledDisabled,
        isDisabled && variant === 'outlined' && styles.buttonOutlinedDisabled,
    ])

    const currentBackground =
        baseStyles && 'backgroundColor' in baseStyles
            ? baseStyles.backgroundColor
            : ''

    const loadingAnimation = useSharedValue(0)

    const loadingAnimationStyles = useAnimatedStyle(() => ({
        marginInline: interpolate(loadingAnimation.value, [0, 1], [0, 34]),
        backgroundColor: interpolateColor(
            loadingAnimation.value,
            [0, 1],
            [currentBackground, theme.colors.backgroundTinted],
            'HSV',
            { useCorrectedHSVInterpolation: true },
        ),
    }))

    useEffect(() => {
        loadingAnimation.value = withSpring(isLoading ? 1 : 0, {
            damping: 10,
            stiffness: 150,
            mass: 0.4,
        })
    }, [isLoading])

    return (
        <Pressable disabled={isDisabled || isLoading} onPress={onPress}>
            {({ pressed }) => (
                <Animated.View
                    style={[
                        baseStyles,
                        pressed && styles.buttonPressed,
                        loadingAnimationStyles,
                    ]}
                >
                    {isLoading ? (
                        <AppSpinner />
                    ) : (
                        <AppText>
                            <Text
                                style={[
                                    styles.buttonText,
                                    variant === 'outlined' &&
                                        styles.buttonTextOutlined,
                                    variant === 'filled' && styles.buttonTextFilled,
                                    isDisabled &&
                                        variant === 'filled' &&
                                        styles.buttonTextFilledDisabled,
                                ]}
                            >
                                {children}
                            </Text>
                        </AppText>
                    )}
                </Animated.View>
            )}
        </Pressable>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        button: {
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 16,
            gap: 8,
        },

        buttonMedium: {
            paddingInline: 10,
            height: 42,
            paddingBlock: 12,
        },

        buttonSmall: {
            paddingInline: 10,
            height: 37,
            paddingBlock: 8,
        },

        buttonFilled: {
            backgroundColor: theme.colors.backgroundContrast,
        },

        buttonOutlined: {
            backgroundColor: theme.colors.background,
            borderWidth: 1,
            borderColor: theme.colors.brandPrimary,
        },

        buttonPressed: {
            opacity: 0.7,
        },

        buttonOutlinedDisabled: {
            opacity: 0.4,
        },

        buttonFilledDisabled: {
            backgroundColor: theme.colors.backgroudSecondary,
        },

        buttonText: {
            fontSize: 14,
            fontFamily: theme.fonts.primaryBold,
        },

        buttonTextFilled: {
            color: theme.colors.textPrimaryInverse,
        },

        buttonTextOutlined: {
            color: theme.colors.brandPrimary,
        },

        buttonTextFilledDisabled: {
            color: theme.colors.textSecondary,
            fontFamily: theme.fonts.primaryRegular,
        },
    })
