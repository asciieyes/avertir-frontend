import { Pressable, StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppText } from '@/ui-kit/AppText'
import { IconClose, IconMapPin } from '@/ui-kit/icons'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

import { Address } from '@/core/address'
import { formatAddressLabel } from '@/core/formatting'

interface AddedAddressItemProps {
    address: Address
    onRemove: () => void
}

export function AddedAddressItem({ address, onRemove }: AddedAddressItemProps) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const label = [
        translate(`cities.${address.city}`),
        address.district,
        formatAddressLabel(address),
    ].join(', ')

    return (
        <View style={styles.container}>
            <IconMapPin style={styles.icon} />

            <AppText variant="body" style={styles.label} numberOfLines={1}>
                {label}
            </AppText>

            <Pressable
                accessibilityRole="button"
                accessibilityLabel={translate(
                    'onboarding.addressSetupPage.removeAddressButton',
                )}
                hitSlop={8}
                onPress={onRemove}
            >
                <IconClose style={styles.icon} />
            </Pressable>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        container: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 9,
            paddingInline: 16,
            paddingBlock: 8,
            borderRadius: 12,
            backgroundColor: theme.colors.backgroundTintedLight,
        },

        icon: {
            color: theme.colors.textPrimary,
        },

        label: {
            flex: 1,
        },
    })
