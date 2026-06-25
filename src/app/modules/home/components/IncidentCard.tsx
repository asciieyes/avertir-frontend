import { StyleSheet, View } from 'react-native'
import { Incident } from '@/core/incidents/types'
import { getIncidentSchedule } from '@/core/incidents/incident-schedule'
import { StylesParameters, useStyles } from '@/shared/styles'
import { useAppTheme } from '@/shared/theme'
import { AppText } from '@/shared/ui-kit/AppText'
import {
    IconClock,
    IconComponent,
    IconPowerOutage,
    IconWaterOutage,
} from '@/shared/ui-kit/icons'

export interface IncidentCardProps {
    incident: Incident
}

const INCIDENT_TYPE_ICONS: Record<Incident['type'], IconComponent> = {
    WATER_OUTAGE: IconWaterOutage,
    POWER_OUTAGE: IconPowerOutage,
}

export function IncidentCard({ incident }: IncidentCardProps) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()

    const TypeIcon = INCIDENT_TYPE_ICONS[incident.type]
    const address = incident.impactedAddresses[0]
    const addressTitle = address
        ? [address.street, address.addressNumber].filter(Boolean).join(' ')
        : incident.impactedCity

    const { dateLabel, isHappeningNow, timeRange } = getIncidentSchedule(incident)

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <TypeIcon color={theme.colors.textPrimary} />
                <AppText style={styles.title}>{addressTitle}</AppText>
            </View>

            <View style={styles.details}>
                <AppText style={styles.city}>{incident.impactedCity}</AppText>

                <View style={styles.schedule}>
                    <IconClock
                        color={
                            isHappeningNow
                                ? theme.colors.critical
                                : theme.colors.textPrimary
                        }
                    />
                    <AppText
                        style={[styles.dateLabel, isHappeningNow && styles.dateLabelNow]}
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

        title: {
            fontFamily: theme.fonts.primaryBold,
            fontSize: 16,
            color: theme.colors.textPrimary,
        },

        // Aligned under the title text (icon width + header gap)
        details: {
            marginTop: 8,
            marginLeft: 30,
            gap: 8,
        },

        city: {
            fontSize: 13,
            color: theme.colors.textSecondary,
        },

        schedule: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
        },

        // Reserve a fixed width so the time range starts at the same position
        // regardless of how long the date label ("Now" / "Today" / a date) is
        dateLabel: {
            minWidth: 64,
            color: theme.colors.textPrimary,
        },

        dateLabelNow: {
            color: theme.colors.critical,
        },

        timeRange: {
            color: theme.colors.textPrimary,
        },
    })
