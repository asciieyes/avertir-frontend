import { Loader2Icon } from 'lucide-react-native'
import { ReactNode, useEffect } from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'
import { AppText } from '../AppText'
import Animated, {
    Easing,
    interpolate,
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSpring,
    withTiming,
} from 'react-native-reanimated'
import { StylesParameters, useStyles } from '@/lib/styles'
import { useAppTheme } from '@/modules/theme'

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
    const loadingBackgroundColor = theme.colors.brandPrimary + '30'

    const loadingAnimationStyles = useAnimatedStyle(() => ({
        marginInline: interpolate(loadingAnimation.value, [0, 1], [0, 24]),
        backgroundColor: interpolateColor(
            loadingAnimation.value,
            [0, 1],
            [currentBackgroundColor, loadingBackgroundColor],
            'HSV',
            { useCorrectedHSVInterpolation: true },
        ),
    }))

    const loaderSpinAnimation = useSharedValue(0)
    const loaderSpinAnimationStyles = useAnimatedStyle(() => ({
        transform: [
            {
                rotate:
                    interpolate(loaderSpinAnimation.value, [0, 1], [0, 360]) + 'deg',
            },
        ],
    }))

    useEffect(() => {
        loadingAnimation.value = withSpring(isLoading ? 1 : 0, {
            damping: 10,
            stiffness: 150,
            mass: 0.4,
        })

        if (isLoading) {
            loaderSpinAnimation.value = withRepeat(
                withTiming(isLoading ? 1 : 0, { duration: 600, easing: Easing.linear }),
                -1,
            )
        } else {
            loaderSpinAnimation.value = 0
        }

        return () => {
            loaderSpinAnimation.value = 0
        }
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
                        <Animated.View style={loaderSpinAnimationStyles}>
                            <Loader2Icon
                                size={20}
                                color={theme.colors.brandPrimary}
                            />
                        </Animated.View>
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
            borderRadius: 10,
            height: 47,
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
