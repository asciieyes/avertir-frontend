import { useTranslation } from 'react-i18next'
import { Pressable, StyleSheet, View } from 'react-native'

import { dedupe } from '@/shared/utils/arrays'

import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useAppTheme } from '@/ui-kit/theme'
import { AppText } from '@/ui-kit/AppText'
import { IconArrowLeft } from '@/ui-kit/icons'

import { formatIncidentTime } from '@/core/incidents'

import { DetailedIncident } from '../../types'

export interface IncidentDetailsHeaderProps {
    incident: DetailedIncident
    onBackPress: () => void
}

const INCIDENT_DATE_LABEL_TRANSLATION_KEYS = {
    NOW: 'incidentCard.dateLabelNow',
    TODAY: 'incidentCard.dateLabelToday',
    TOMORROW: 'incidentCard.dateLabelTomorrow',
} as const

const BACK_BUTTON_HIT_SLOP = 12

export function IncidentDetailsHeader({
    incident,
    onBackPress,
}: IncidentDetailsHeaderProps) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()
    const [translate] = useTranslation()

    const { dateLabelType, formattedDate, startTime, endTime } = formatIncidentTime(
        incident,
        'en-US', // TODO: pass a language
    )

    const dateLabel =
        dateLabelType === 'PLAIN_DATE'
            ? formattedDate
            : translate(INCIDENT_DATE_LABEL_TRANSLATION_KEYS[dateLabelType])

    const districts = dedupe(
        [...incident.impactedLocations, ...incident.impactedAddresses].flatMap(
            location => (location.district ? [location.district] : []),
        ),
    ).join(', ')

    return (
        <View style={styles.header}>
            <Pressable
                style={styles.backButton}
                hitSlop={BACK_BUTTON_HIT_SLOP}
                accessibilityRole="button"
                onPress={onBackPress}
            >
                <IconArrowLeft color={theme.colors.textSecondary} />

                <AppText style={styles.backButtonText}>
                    {translate('incidentDetails.header.back')}
                </AppText>
            </Pressable>

            <AppText
                variant="headingLevel1"
                style={styles.heading}
                accessibilityRole="header"
            >
                {translate(`incidentDetails.header.headings.${incident.type}`)}
            </AppText>

            <AppText style={styles.description}>
                <AppText
                    style={[
                        styles.dateLabel,
                        dateLabelType !== 'PLAIN_DATE' && styles.dateLabelHighlighted,
                    ]}
                >
                    {dateLabel}
                </AppText>

                {districts &&
                    translate('incidentDetails.header.location', { districts })}
            </AppText>

            <View style={styles.timeRow}>
                <View style={styles.timeCell}>
                    <AppText style={styles.timeCellText}>{startTime}</AppText>
                </View>

                <AppText style={styles.timeSeparator}>-</AppText>

                {endTime ? (
                    <View style={styles.timeCell}>
                        <AppText style={styles.timeCellText}>{endTime}</AppText>
                    </View>
                ) : (
                    <View style={[styles.timeCell, styles.timeCellUnknown]}>
                        <AppText
                            style={[styles.timeCellText, styles.timeCellTextUnknown]}
                        >
                            ?
                        </AppText>
                    </View>
                )}
            </View>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        header: {
            alignItems: 'flex-start',
        },

        backButton: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 2,
        },

        backButtonText: {
            fontSize: 14,
            lineHeight: 18,
            color: theme.colors.textSecondary,
        },

        heading: {
            fontSize: 40,
            lineHeight: 44,
            color: theme.colors.textPrimary,
        },

        description: {
            marginTop: 22,
            fontSize: 16,
            lineHeight: 20,
            color: theme.colors.textPrimary,
        },

        dateLabel: {
            fontSize: 16,
            lineHeight: 20,
        },

        dateLabelHighlighted: {
            color: theme.colors.textHighlight,
        },

        timeRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 7,
            marginTop: 16,
        },

        timeCell: {
            height: 36,
            minWidth: 62,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 12,
            borderRadius: 10,
            backgroundColor: theme.colors.backgroundTintedLight,
        },

        timeCellUnknown: {
            borderWidth: 1,
            borderStyle: 'dashed',
            borderColor: theme.colors.borderSubtle,
            backgroundColor: theme.colors.background,
        },

        timeCellText: {
            fontSize: 14,
            lineHeight: 18,
            color: theme.colors.textPrimary,
        },

        timeCellTextUnknown: {
            opacity: 0.4,
        },

        timeSeparator: {
            fontSize: 16,
            lineHeight: 20,
            color: theme.colors.textPrimary,
        },
    })
