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
    isDisabled?: boolean
    isLoading?: boolean
    onPress?: VoidFunction
}

export function AppButton({
    children,
    isDisabled,
    isLoading,
    onPress,
}: AppButtonProps) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()

    const loadingAnimation = useSharedValue(0)

    const currentBackgroundColor = isDisabled
        ? styles.buttonDisabled.backgroundColor
        : styles.button.backgroundColor
    const loadingBackgroundColor = theme.colors.brandPrimaryTint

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
                        pressed && styles.buttonPressed,
                        isDisabled && styles.buttonDisabled,
                        loadingAnimationStyles,
                    ]}
                >
                    {isLoading ? (
                        <AppSpinner />
                    ) : (
                        <AppText>
                            <Text
                                style={{
                                    ...styles.buttonText,
                                    ...(isDisabled ? styles.buttonTextDisabled : {}),
                                }}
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
