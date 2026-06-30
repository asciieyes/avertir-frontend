import { useEffect } from 'react'
import Animated, {
    Easing,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated'
import { IconLoader } from './icons'
import { useAppTheme } from '@/ui-kit/theme'

export interface AppSpinnerProps {
    width?: number
    height?: number
}

export function AppSpinner({ width = 24, height = 24 }: AppSpinnerProps) {
    const { theme } = useAppTheme()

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
        loaderSpinAnimation.value = withRepeat(
            withTiming(1, {
                duration: 600,
                easing: Easing.linear,
            }),
            -1,
        )

        return () => {
            loaderSpinAnimation.value = 0
        }
    }, [])

    return (
        <Animated.View style={loaderSpinAnimationStyles}>
            <IconLoader
                color={theme.colors.brandPrimary}
                width={width}
                height={height}
            />
        </Animated.View>
    )
}
