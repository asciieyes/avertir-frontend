import { useTranslation } from 'react-i18next'
import { StyleSheet, View } from 'react-native'

import { dedupe } from '@/shared/utils/arrays'
import { useDeviceTimezone } from '@/shared/utils/timezone'

import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useAppTheme } from '@/ui-kit/theme'
import { AppText } from '@/ui-kit/AppText'
import {
    IconClock,
    IconComponent,
    IconPowerOutage,
    IconWaterOutage,
} from '@/ui-kit/icons'

import { DetailedIncident, IncidentType } from '@/core/incidents'
import { formatIncidentTime } from '@/core/incidents'

import { IncidentAddresses } from './IncidentAddresses'

export interface IncidentCardProps {
    incident: DetailedIncident
}

const INCIDENT_TYPE_ICONS: Record<IncidentType, IconComponent> = {
    WATER_OUTAGE: IconWaterOutage,
    POWER_OUTAGE: IconPowerOutage,
}

const INCIDENT_DATE_LABEL_TRANSLATION_KEYS = {
    NOW: 'incidentCard.dateLabelNow',
    TODAY: 'incidentCard.dateLabelToday',
    TOMORROW: 'incidentCard.dateLabelTomorrow',
} as const

export function IncidentCard({ incident }: IncidentCardProps) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()
    const [translate] = useTranslation()

    const timezone = useDeviceTimezone()

    const IncidentTypeIcon = INCIDENT_TYPE_ICONS[incident.type]

    const {
        dateLabelType,
        formattedDate,
        startTime: formattedStartTime,
        endTime: formattedEndTime,
    } = formatIncidentTime(
        incident,
        'en-US', // TODO: pass a language
        timezone ?? 'UTC',
    )

    const dateLabel =
        dateLabelType === 'PLAIN_DATE'
            ? formattedDate
            : translate(INCIDENT_DATE_LABEL_TRANSLATION_KEYS[dateLabelType])

    const untilEndTime =
        formattedEndTime &&
        translate('incidentCard.timeUntil', { time: formattedEndTime })

    const startToEndTime = formattedEndTime
        ? `${formattedStartTime} - ${formattedEndTime}`
        : formattedStartTime

    const timeText = dateLabelType === 'NOW' ? untilEndTime : startToEndTime

    const districtList = dedupe(
        incident.impactedAddresses.map(address => address.district),
    ).join(', ')

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <IncidentTypeIcon color={theme.colors.textPrimary} />

                <IncidentAddresses incident={incident} />
            </View>

            <View style={styles.details}>
                <AppText style={styles.subtitle}>{districtList}</AppText>

                <View style={styles.dateTimeRow}>
                    <IconClock
                        color={
                            dateLabelType === 'NOW'
                                ? theme.colors.textHighlight
                                : theme.colors.textPrimary
                        }
                    />

                    <AppText
                        style={[
                            styles.dateLabel,
                            dateLabelType === 'NOW' && styles.dateLabelNow,
                        ]}
                    >
                        {dateLabel}
                    </AppText>

                    {timeText && <AppText style={styles.time}>{timeText}</AppText>}
                </View>
            </View>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        card: {
            backgroundColor: theme.colors.backgroundTintedLight,
            borderRadius: 16,
            paddingVertical: 20,
            paddingHorizontal: 18,
        },

        header: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
        },

        details: {
            marginTop: 4,
            marginLeft: 30,
        },

        subtitle: {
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
            minWidth: 77,
            color: theme.colors.textPrimary,
        },

        dateLabelNow: {
            color: theme.colors.textHighlight,
        },

        time: {
            color: theme.colors.textPrimary,
            fontFamily: theme.fonts.primaryRegular,
        },
    })
