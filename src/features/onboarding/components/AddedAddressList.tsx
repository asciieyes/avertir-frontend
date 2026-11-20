import { StyleSheet, View } from 'react-native'
import Animated, {
    FadeInDown,
    Keyframe,
    LinearTransition,
} from 'react-native-reanimated'

import { useStyles } from '@/ui-kit/utils/styles'

import { Address } from '@/core/address'

import { AddedAddressItem } from './AddedAddressItem'

const ITEM_ENTERING_ANIMATION = FadeInDown.duration(250)
const ITEM_EXITING_ANIMATION = new Keyframe({
    0: { opacity: 1, transform: [{ scale: 1 }] },
    100: { opacity: 0, transform: [{ scale: 0.92 }] },
}).duration(80)
const ITEM_LAYOUT_ANIMATION = LinearTransition.duration(200)

interface AddedAddressListProps {
    addresses: Address[]
    onRemove: (addressId: string) => void
}

export function AddedAddressList({ addresses, onRemove }: AddedAddressListProps) {
    const styles = useStyles(stylesheet)

    return (
        <View style={styles.list}>
            {addresses.map(address => (
                <Animated.View
                    key={address.id}
                    entering={ITEM_ENTERING_ANIMATION}
                    exiting={ITEM_EXITING_ANIMATION}
                    layout={ITEM_LAYOUT_ANIMATION}
                >
                    <AddedAddressItem
                        address={address}
                        onRemove={() => onRemove(address.id)}
                    />
                </Animated.View>
            ))}
        </View>
    )
}

const stylesheet = () =>
    StyleSheet.create({
        list: {
            gap: 7,
            marginBottom: 10,
            paddingInline: 10,
        },
    })
