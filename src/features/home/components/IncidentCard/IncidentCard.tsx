import { useTranslation } from 'react-i18next'
import { Pressable, StyleSheet, View } from 'react-native'

import { dedupe } from '@/shared/utils/arrays'

import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useAppTheme } from '@/ui-kit/theme'
import { AppText } from '@/ui-kit/AppText'
import {
    IconClock,
    IconComponent,
    IconPowerOutage,
    IconWaterOutage,
} from '@/ui-kit/icons'

import { Incident, IncidentType } from '@/core/incidents'
import { formatIncidentTime } from '@/core/incidents'

import { IncidentLocations } from './IncidentLocations'
import { IncidentCardLocation } from './types'

export interface IncidentCardProps {
    incident: Incident
    locations: IncidentCardLocation[]
    onPress?: () => void
}

const INCIDENT_TYPE_ICONS: Record<IncidentType, IconComponent> = {
    WATER_OUTAGE: IconWaterOutage,
    POWER_OUTAGE: IconPowerOutage,
}

export function IncidentCard({ incident, locations, onPress }: IncidentCardProps) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()
    const [translate] = useTranslation()

    const IncidentTypeIcon = INCIDENT_TYPE_ICONS[incident.type]

    const {
        dateLabelType,
        formattedDate,
        startTime: formattedStartTime,
        endTime: formattedEndTime,
    } = formatIncidentTime(
        incident,
        'en-US', // TODO: pass a language
    )

    const dateLabel =
        dateLabelType === 'PLAIN_DATE'
            ? formattedDate
            : translate(`incidentDateLabels.${dateLabelType}`)

    const untilEndTime =
        formattedEndTime &&
        translate('incidentCard.timeUntil', { time: formattedEndTime })

    const startToEndTime = formattedEndTime
        ? `${formattedStartTime} - ${formattedEndTime}`
        : formattedStartTime

    const timeText = dateLabelType === 'NOW' ? untilEndTime : startToEndTime

    const districtList = dedupe(
        locations.flatMap(location => (location.district ? [location.district] : [])),
    ).join(', ')

    return (
        <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            onPress={onPress}
        >
            <View style={styles.header}>
                <IncidentTypeIcon color={theme.colors.textPrimary} />

                <IncidentLocations locations={locations} />
            </View>

            <View style={styles.details}>
                {districtList && (
                    <AppText style={styles.subtitle}>{districtList}</AppText>
                )}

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
        </Pressable>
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

        cardPressed: {
            opacity: 0.7,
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
