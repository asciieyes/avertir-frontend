import { ReactNode, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { StyleSheet, View } from 'react-native'
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated'
import { useStyles } from '@/ui-kit/utils/styles'
import { NotificationMockupItem } from '../components/NotificationMockupItem'

const APPEAR_DELAY_MS = 1300
const STAGGER_MS = 50
const VISIBLE_DURATION_MS = 900
const TRANSITION_DURATION_MS = 500
const APPEAR_OFFSET_Y = 5
const SWIPE_DISTANCE_X = 350

const NOTIFICATIONS = ['waterOutage', 'powerOutage'] as const

export function NotificationsMockupView() {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    return (
        <View style={styles.container} aria-hidden>
            {NOTIFICATIONS.map((notification, index) => (
                <AnimatedNotification
                    key={notification}
                    delayMilliseconds={APPEAR_DELAY_MS + index * STAGGER_MS}
                >
                    <NotificationMockupItem
                        {...translate(
                            `onboarding.welcomePage.notificationsMockup.${notification}`,
                            { returnObjects: true },
                        )}
                    />
                </AnimatedNotification>
            ))}
        </View>
    )
}

function AnimatedNotification({
    delayMilliseconds,
    children,
}: {
    delayMilliseconds: number
    children: ReactNode
}) {
    const opacity = useSharedValue(0)
    const translateY = useSharedValue(APPEAR_OFFSET_Y)
    const translateX = useSharedValue(0)

    useEffect(() => {
        const transition = { duration: TRANSITION_DURATION_MS }

        opacity.value = withDelay(
            delayMilliseconds,
            withSequence(
                withTiming(1, transition),
                withDelay(VISIBLE_DURATION_MS, withTiming(0, transition)),
            ),
        )
        translateY.value = withDelay(delayMilliseconds, withSpring(0))
        translateX.value = withDelay(
            delayMilliseconds + TRANSITION_DURATION_MS + VISIBLE_DURATION_MS,
            withTiming(SWIPE_DISTANCE_X, transition),
        )
    }, [delayMilliseconds, opacity, translateX, translateY])

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
        ],
    }))

    return <Animated.View style={animatedStyle}>{children}</Animated.View>
}

const stylesheet = () =>
    StyleSheet.create({
        container: {
            gap: 8,
            pointerEvents: 'none',
            marginBottom: 20,
            paddingInline: 14,
        },
    })
