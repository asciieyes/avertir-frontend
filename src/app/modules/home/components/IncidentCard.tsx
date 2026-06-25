import { StyleSheet, View } from 'react-native'
import { Address } from '@/core/address'
import {
    DetailedIncident,
    getIncidentTime,
    IncidentDateLabelType,
    IncidentType,
} from '@/core/incidents'
import { StylesParameters, useStyles } from '@/shared/styles'
import { useAppTheme } from '@/shared/theme'
import { AppText } from '@/shared/ui-kit/AppText'
import {
    IconClock,
    IconComponent,
    IconPowerOutage,
    IconWaterOutage,
} from '@/shared/ui-kit/icons'
import { useDeviceTimezone } from '@/shared/utils/timezone'
import { useTranslation } from 'react-i18next'

export interface IncidentCardProps {
    incident: DetailedIncident
}

const INCIDENT_TYPE_ICONS: Record<IncidentType, IconComponent> = {
    WATER_OUTAGE: IconWaterOutage,
    POWER_OUTAGE: IconPowerOutage,
}

const INCIDENT_DATE_LABEL_TRANSLATION_KEYS = {
    [IncidentDateLabelType.NOW]: 'incidentCard.dateLabelNow',
    [IncidentDateLabelType.TODAY]: 'incidentCard.dateLabelToday', // TODO: move to core?
} as const

const VISIBLE_ADDRESSES_LIMIT = 2

function formatAddressTitle(address: Address) {
    return [address.street, address.addressNumber].filter(Boolean).join(' ')
}

export function IncidentCard({ incident }: IncidentCardProps) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()
    const [translate] = useTranslation()

    const timezone = useDeviceTimezone()

    const IncidentTypeIcon = INCIDENT_TYPE_ICONS[incident.type]

    const visibleAddresses = incident.impactedAddresses.slice(
        0,
        VISIBLE_ADDRESSES_LIMIT,
    )
    const hiddenAddressesCount =
        incident.impactedAddresses.length - visibleAddresses.length

    const { dateLabelType, formattedDate, timeRange } = getIncidentTime(
        incident,
        'en-US', // TODO: pass a language
        timezone ?? 'UTC',
    )

    const dateLabel =
        dateLabelType === IncidentDateLabelType.BASIC_DATE
            ? formattedDate
            : translate(INCIDENT_DATE_LABEL_TRANSLATION_KEYS[dateLabelType])

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <IncidentTypeIcon color={theme.colors.textPrimary} />

                <View style={styles.addresses}>
                    {visibleAddresses.length > 0 ? (
                        visibleAddresses.map((address, index) => {
                            const isLastVisible =
                                index === visibleAddresses.length - 1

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
                        })
                    ) : (
                        <AppText style={styles.title}>{incident.impactedCity}</AppText>
                    )}
                </View>
            </View>

            <View style={styles.details}>
                <AppText style={styles.city}>{incident.impactedCity}</AppText>

                <View style={styles.dateTimeRow}>
                    <IconClock
                        color={
                            dateLabelType === IncidentDateLabelType.NOW
                                ? theme.colors.critical
                                : theme.colors.textPrimary
                        }
                    />

                    <AppText
                        style={[
                            styles.dateLabel,
                            dateLabelType === IncidentDateLabelType.NOW &&
                                styles.dateLabelNow,
                        ]}
                    >
                        {dateLabel}
                    </AppText>

                    <AppText style={styles.timeRange}>{timeRange}</AppText>
                </View>
            </View>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        card: {
            backgroundColor: theme.colors.backgroundTinted,
            borderRadius: 16,
            paddingVertical: 20,
            paddingHorizontal: 18,
        },

        header: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
        },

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

        details: {
            marginTop: 4,
            marginLeft: 30,
        },

        city: {
            fontSize: 13,
            color: theme.colors.textSecondary,
        },

        dateTimeRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            marginTop: 14,
        },

        dateLabel: {
            minWidth: 64,
            color: theme.colors.textPrimary,
        },

        dateLabelNow: {
            color: theme.colors.critical,
        },

        timeRange: {
            color: theme.colors.textPrimary,
            fontFamily: theme.fonts.primaryRegular,
        },
    })
