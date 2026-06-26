import { useTranslation } from 'react-i18next'
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    interpolate,
    withSpring,
} from 'react-native-reanimated'
import { Address } from '@/core/address'
import { AppText } from '@/shared/ui-kit/AppText'
import { StylesParameters, useStyles } from '@/shared/styles'
import { Pressable, StyleSheet } from 'react-native'
import { useAppTheme } from '@/shared/theme'
import { IconClose, IconPlus } from '@/shared/ui-kit/icons'

interface AddressItemProps {
    address: Address
    isSelected: boolean
    onIsSelectedChange: (isSelected: boolean) => void
}

export function AddressItem({
    address,
    isSelected,
    onIsSelectedChange,
}: AddressItemProps) {
    const { theme } = useAppTheme()
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const pressAnimation = useSharedValue(1)
    function handlePressIn() {
        pressAnimation.value = withSpring(1.1, { duration: 0.1 })
    }
    function handlePressOut() {
        pressAnimation.value = withSpring(1, { duration: 0.1 })
    }

    const pressAnimationScale = useAnimatedStyle(() => ({
        transform: [{ scaleY: pressAnimation.value }],
    }))

    const pressAnimationOpacity = useAnimatedStyle(() => ({
        opacity: interpolate(pressAnimation.value, [1, 1.1], [1, 0.8]),
    }))

    return (
        <Pressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => onIsSelectedChange(!isSelected)}
        >
            <Animated.View
                style={[
                    styles.addressItem,
                    isSelected && {
                        animationName: {
                            '100%': {
                                backgroundColor: theme.colors.backgroundContrast,
                                borderColor: theme.colors.textPrimaryInverse,
                            },
                        },
                        animationDuration: '200ms',
                        animationFillMode: 'both',
                    },
                    pressAnimationOpacity,
                    pressAnimationScale,
                ]}
            >
                <AppText
                    style={[
                        styles.addressTitle,
                        isSelected && styles.addressTitleSelected,
                    ]}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                >
                    {translate(`cities.${address.city}`)},{' '}
                    {address.street +
                        (address.addressNumber ? `, ${address.addressNumber}` : '')}
                </AppText>

                {isSelected ? (
                    <IconClose
                        style={styles.actionIcon}
                        color={theme.colors.textPrimaryInverse}
                    />
                ) : (
                    <IconPlus
                        style={[styles.actionIcon]}
                        color={theme.colors.textPrimary}
                    />
                )}
            </Animated.View>
        </Pressable>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        addressItem: {
            height: 40,
            paddingInline: 16,
            paddingBlock: 6,
            backgroundColor: theme.colors.background,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.colors.textPrimary,
            boxShadow: `1px 2px 0px ${theme.colors.brandPrimary}`,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
        },

        addressItemSelected: {
            backgroundColor: theme.colors.backgroundContrast,
            borderColor: theme.colors.textPrimaryInverse,
        },

        addressTitle: {
            fontFamily: theme.fonts.primaryRegular,
            flex: 1,
        },

        addressTitleSelected: {
            color: theme.colors.textPrimaryInverse,
        },

        actionIcon: {
            width: 16,
            height: 16,
        },
    })
