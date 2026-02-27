import { AppText } from '@/components/ui/AppText'
import { IconPlus } from '@/components/ui/icons/Plus'
import { AddressSearchItem } from '@/lib/frontend-api-client/v1'
import { StylesParameters, useStyles } from '@/lib/styles'
import { useRef } from 'react'
import { Animated, Pressable, StyleSheet } from 'react-native'

interface AddressItemProps {
    address: AddressSearchItem
}

export function AddressItem({ address }: AddressItemProps) {
    const styles = useStyles(stylesheet)

    const scaleAnimation = useRef(new Animated.Value(1)).current

    function handlePressIn() {
        Animated.timing(scaleAnimation, {
            toValue: 1.1,
            duration: 120,
            useNativeDriver: true,
        }).start()
    }

    function handlePressOut() {
        Animated.timing(scaleAnimation, {
            toValue: 1,
            duration: 120,
            useNativeDriver: true,
        }).start()
    }

    return (
        <Animated.View
            style={{
                transform: [{ scaleY: scaleAnimation }],
                opacity: scaleAnimation.interpolate({
                    inputRange: [1, 1.1],
                    outputRange: [1, 0.5],
                }),
            }}
        >
            <Pressable
                style={styles.addressItem}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
            >
                <AppText
                    style={styles.addressTitle}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                >
                    {address.city},{' '}
                    {address.street +
                        (address.addressNumber ? `, ${address.addressNumber}` : '')}
                </AppText>

                <IconPlus style={styles.addIcon} />
            </Pressable>
        </Animated.View>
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

        addressTitle: {
            fontFamily: theme.fonts.primaryBold,
            flex: 1,
        },

        addIcon: {
            width: 16,
        },
    })
