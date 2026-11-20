import { useTranslation } from 'react-i18next'
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'

import { dedupe } from '@/shared/utils/arrays'

import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useAppTheme } from '@/ui-kit/theme'
import { AppText } from '@/ui-kit/AppText'

import { ImpactedLocation, IncidentType } from '@/core/incidents'

export interface IncidentLocationsPanelProps {
    incidentType: IncidentType
    locations: ImpactedLocation[]
}

const BACKGROUND_IMAGES: Record<IncidentType, ImageSourcePropType> = {
    POWER_OUTAGE: require('@assets/images/incident-locations-panel-power-outage.png'),
    WATER_OUTAGE: require('@assets/images/incident-locations-panel-water-outage.png'),
}

export function IncidentLocationsPanel({
    incidentType,
    locations,
}: IncidentLocationsPanelProps) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()
    const [translate] = useTranslation()

    const hasMultipleDistricts =
        dedupe(
            locations
                .map(location => location.district)
                .filter(district => !!district),
        ).length > 1

    const hasWholeDistrictLocations = locations.some(
        location => !location.streets && !location.neighborhood && location.district,
    )

    const isWholeDistrictOutage = !hasMultipleDistricts && hasWholeDistrictLocations

    function formatLocation(location: ImpactedLocation) {
        if (!location.district) {
            return null
        }

        let result = hasMultipleDistricts ? location.district : ''

        if (location.neighborhood) {
            const formattedNeighborhood = result
                ? ` (${location.neighborhood})`
                : location.neighborhood
            result += formattedNeighborhood
        }

        if (location.streets) {
            result += result ? `, ${location.streets}` : location.streets
        }

        return result
    }

    return (
        <View style={styles.container}>
            <View style={styles.background}>
                <Image
                    style={styles.backgroundImage}
                    source={BACKGROUND_IMAGES[incidentType]}
                    resizeMode="cover"
                />

                <LinearGradient
                    style={StyleSheet.absoluteFill}
                    colors={[
                        theme.colors.backgroundTransparent,
                        theme.colors.background,
                    ]}
                    locations={[0.6, 0.95]}
                />
            </View>

            <View style={styles.pane}>
                <AppText style={styles.text}>
                    {isWholeDistrictOutage
                        ? translate(
                              `incidentDetails.wholeDistrictDescription.${incidentType}`,
                          )
                        : translate(`incidentDetails.description.${incidentType}`)}
                </AppText>

                <View>
                    {locations.map((location, index) => (
                        <View
                            key={location.id}
                            style={[
                                styles.locationRow,
                                locations.length > 1 &&
                                    index !== locations.length - 1 &&
                                    styles.locationRowDivided,
                            ]}
                        >
                            <AppText style={styles.text}>
                                {formatLocation(location)}
                            </AppText>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        container: {
            overflow: 'hidden',
            borderRadius: 14,
            minHeight: 410,
        },

        background: {
            position: 'absolute',
            top: -10,
            left: -30,
            right: -30,
            bottom: 0,
            maxHeight: 431,
        },

        backgroundImage: {
            width: '100%',
            height: '100%',
        },

        pane: {
            margin: 14,
            padding: 15,
            gap: 10,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: theme.colors.background,
            minHeight: 355,
            backgroundColor: theme.colors.backgroundGlassDense,
        },

        text: {
            color: theme.colors.textPrimary,
        },

        locationRow: {
            paddingVertical: 6,
        },

        locationRowDivided: {
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.borderSubtle,
        },
    })
