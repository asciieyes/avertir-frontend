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

    const loadingAnimation = useSharedValue(0)

    const isOutlined = variant === 'outlined'

    const filledBackgroundColor = isDisabled
        ? styles.buttonDisabled.backgroundColor
        : styles.button.backgroundColor
    const currentBackgroundColor = isOutlined
        ? styles.buttonOutlined.backgroundColor
        : filledBackgroundColor
    const loadingBackgroundColor = theme.colors.backgroundTinted

    const loadingAnimationStyles = useAnimatedStyle(() => ({
        marginInline: interpolate(loadingAnimation.value, [0, 1], [0, 34]),
        backgroundColor: interpolateColor(
            loadingAnimation.value,
            [0, 1],
            [currentBackgroundColor, loadingBackgroundColor],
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
        <Pressable disabled={isDisabled} onPress={onPress}>
            {({ pressed }) => (
                <Animated.View
                    style={[
                        styles.button,
                        size === 'small' && styles.buttonSmall,
                        isOutlined && styles.buttonOutlined,
                        pressed && styles.buttonPressed,
                        isDisabled &&
                            (isOutlined
                                ? styles.buttonOutlinedDisabled
                                : styles.buttonDisabled),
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
                                    isOutlined && styles.buttonTextOutlined,
                                    isDisabled &&
                                        !isOutlined &&
                                        styles.buttonTextDisabled,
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
            backgroundColor: theme.colors.backgroundContrast,
            paddingInline: 10,
            paddingBlock: 12,
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 16,
            height: 42,
            gap: 8,
        },

        buttonSmall: {
            height: 37,
            paddingBlock: 8,
        },

        buttonOutlined: {
            backgroundColor: theme.colors.background,
            borderWidth: 1,
            borderColor: theme.colors.brandPrimary,
        },

        buttonOutlinedDisabled: {
            opacity: 0.4,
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

        buttonTextOutlined: {
            color: theme.colors.brandPrimary,
        },

        buttonTextDisabled: {
            color: theme.colors.textSecondary,
            fontFamily: theme.fonts.primaryRegular,
        },
    })
