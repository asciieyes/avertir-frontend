import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useEffect, useRef } from 'react'
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native'

const SHINE_OFFSET_PERCENTAGE = 60

export function AddressListLoadingSkeleton() {
    const styles = useStyles(stylesheet)

    const { width } = useWindowDimensions()

    const shineMoveAnimation = useRef(new Animated.Value(0)).current

    useEffect(() => {
        const animation = Animated.loop(
            Animated.timing(shineMoveAnimation, {
                toValue: 1,
                useNativeDriver: true,
                duration: 1000,
            }),
        )

        animation.start()

        return () => animation.stop()
    }, [])

    return (
        <View style={styles.container}>
            {Array(3)
                .fill(null)
                .map((_, index) => (
                    <View style={styles.addressItemSkeleton} key={index}>
                        <Animated.View
                            style={{
                                ...styles.shineWrapper,
                                transform: [
                                    {
                                        translateX: shineMoveAnimation.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [
                                                -SHINE_OFFSET_PERCENTAGE,
                                                width,
                                            ],
                                        }),
                                    },
                                ],
                                opacity: shineMoveAnimation.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [1, 0],
                                }),
                            }}
                        >
                            <View
                                style={{
                                    ...styles.shine,
                                }}
                            ></View>
                        </Animated.View>
                    </View>
                ))}
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        container: {
            gap: 12,
        },

        addressItemSkeleton: {
            position: 'relative',
            overflow: 'hidden',
            height: 40,
            paddingInline: 16,
            paddingBlock: 6,
            backgroundColor: theme.colors.backgroundTertiary,
            borderWidth: 1,
            borderColor: theme.colors.backgroudSecondary,
            borderRadius: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
        },

        shineWrapper: {
            position: 'absolute',
            top: '50%',
            left: 0,
        },

        shine: {
            transform: [{ rotate: '18deg' }, { translateY: '-50%' }],
            filter: [{ blur: 6 }],
            backgroundColor: theme.colors.background,
            height: 60,
            width: 50,
        },
    })
