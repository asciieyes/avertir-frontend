import { StyleSheet, View } from 'react-native'
import { Address } from '@/core/address'
import { DetailedIncident } from '@/core/incidents'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { AppText } from '@/ui-kit/AppText'

const VISIBLE_ADDRESSES_LIMIT = 2

function formatAddressTitle(address: Address) {
    return [address.street, address.addressNumber].filter(Boolean).join(' ')
}

export function IncidentAddresses({ incident }: { incident: DetailedIncident }) {
    const styles = useStyles(stylesheet)

    const visibleAddresses = incident.impactedAddresses.slice(
        0,
        VISIBLE_ADDRESSES_LIMIT,
    )
    const hiddenAddressesCount =
        incident.impactedAddresses.length - visibleAddresses.length

    return (
        <View style={styles.addresses}>
            {visibleAddresses.map((address, index) => {
                const isLastVisible = index === visibleAddresses.length - 1

                return (
                    <View key={address.id} style={styles.addressRow}>
                        <AppText style={styles.title} numberOfLines={1}>
                            {formatAddressTitle(address)}
                        </AppText>

                        {isLastVisible && hiddenAddressesCount > 0 && (
                            <AppText style={styles.hiddenAddressesCount}>
                                {` (+${hiddenAddressesCount})`}
                            </AppText>
                        )}
                    </View>
                )
            })}
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        addresses: {
            flex: 1,
            gap: 4,
        },

        addressRow: {
            flexDirection: 'row',
            alignItems: 'baseline',
        },

        title: {
            flexShrink: 1,
            fontFamily: theme.fonts.primaryBold,
            fontSize: 16,
            lineHeight: 20,
            color: theme.colors.textPrimary,
        },

        hiddenAddressesCount: {
            marginLeft: 2,
            fontSize: 11,
            color: theme.colors.textPrimary,
        },
    })
