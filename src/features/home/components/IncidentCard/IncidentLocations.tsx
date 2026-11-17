import { StyleSheet, View } from 'react-native'

import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { AppText } from '@/ui-kit/AppText'

import { IncidentCardLocation } from './types'

const VISIBLE_LOCATIONS_LIMIT = 2

export function IncidentLocations({
    locations,
}: {
    locations: IncidentCardLocation[]
}) {
    const styles = useStyles(stylesheet)

    const visibleLocations = locations.slice(0, VISIBLE_LOCATIONS_LIMIT)
    const hiddenLocationsCount = locations.length - visibleLocations.length

    return (
        <View style={styles.locations}>
            {visibleLocations.map((location, index) => {
                const isLastVisible = index === visibleLocations.length - 1

                return (
                    <View key={location.key} style={styles.locationRow}>
                        <AppText style={styles.title} numberOfLines={1}>
                            {location.title}
                        </AppText>

                        {isLastVisible && hiddenLocationsCount > 0 && (
                            <AppText style={styles.hiddenLocationsCount}>
                                {` (+${hiddenLocationsCount})`}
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
        locations: {
            flex: 1,
            gap: 4,
        },

        locationRow: {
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

        hiddenLocationsCount: {
            marginLeft: 2,
            fontSize: 11,
            color: theme.colors.textPrimary,
        },
    })
