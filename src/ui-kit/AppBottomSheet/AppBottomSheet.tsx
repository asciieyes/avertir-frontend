import { ReactNode } from 'react'
import { Modal, Pressable, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import {
    GestureDetector,
    GestureHandlerRootView,
    usePanGesture,
} from 'react-native-gesture-handler'

import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import Animated, {
    FadeIn,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSpring,
    withTiming,
} from 'react-native-reanimated'
import { scheduleOnRN } from 'react-native-worklets'

interface AppBottomSheetProps {
    isOpen: boolean
    onClose: VoidFunction
    children: ReactNode
}

const SWIPE_VELOCITY_TRIGGER = 300
const SWIPE_VELOCITY_TRIGGER_MIN_TRANSLATION = 100

const SWIPE_TRANSLATION_TRIGGER = 300

export function AppBottomSheet({ isOpen, onClose, children }: AppBottomSheetProps) {
    const styles = useStyles(stylesheet)

    const insets = useSafeAreaInsets()

    const swipePosition = useSharedValue(0)
    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: swipePosition.value }],
    }))

    const panGesture = usePanGesture({
        onUpdate(event) {
            swipePosition.value = Math.max(0, event.translationY)
        },
        onDeactivate(event) {
            if (
                (event.velocityY >= SWIPE_VELOCITY_TRIGGER &&
                    event.translationY >= SWIPE_VELOCITY_TRIGGER_MIN_TRANSLATION) ||
                event.translationY >= SWIPE_TRANSLATION_TRIGGER
            ) {
                swipePosition.value = withDelay(400, withTiming(0, { duration: 10 }))
                scheduleOnRN(onClose)
            } else {
                swipePosition.value = withSpring(0, {
                    damping: 16,
                    mass: 1,
                    stiffness: 165,
                })
            }
        },
    })

    return (
        <Modal
            transparent
            visible={isOpen}
            animationType="slide"
            onRequestClose={onClose}
            statusBarTranslucent
            navigationBarTranslucent
        >
            <View style={styles.modalContainer}>
                <Pressable
                    style={styles.backdrop}
                    onPress={onClose}
                    accessible={false}
                    importantForAccessibility="no"
                >
                    {isOpen && (
                        <Animated.View
                            entering={FadeIn.delay(180).duration(300)}
                            style={styles.backdropOverlay}
                        />
                    )}
                </Pressable>

                <Animated.View
                    style={[
                        styles.sheet,
                        { paddingBottom: insets.bottom },
                        animatedStyle,
                    ]}
                >
                    <GestureHandlerRootView style={styles.grabberArea}>
                        <GestureDetector gesture={panGesture}>
                            <View style={styles.grabberArea}>
                                <View style={styles.grabber} />
                            </View>
                        </GestureDetector>
                    </GestureHandlerRootView>

                    <View style={styles.sheetContent}>{children}</View>
                </Animated.View>
            </View>
        </Modal>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        modalContainer: {
            flex: 1,
            justifyContent: 'flex-end',
        },

        backdrop: {
            ...StyleSheet.absoluteFill,
        },

        backdropOverlay: {
            flex: 1,
            backgroundColor: theme.colors.backgroundOverlay,
        },

        sheet: {
            height: '88%',
            backgroundColor: theme.colors.backgroundSheet,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
        },

        grabberArea: {
            height: 40,
        },

        grabber: {
            alignSelf: 'center',
            marginTop: 6,
            width: 66,
            height: 6,
            borderRadius: 3,
            backgroundColor: theme.colors.backgroudSecondary,
        },

        sheetContent: {
            flex: 1,
            paddingInline: 31,
        },
    })
