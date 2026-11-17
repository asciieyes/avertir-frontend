import { useTranslation } from 'react-i18next'
import { StyleSheet, View } from 'react-native'
import Animated, { FadeIn } from 'react-native-reanimated'

import { useStorageItem } from '@/shared/storage/hooks'

import { AppText } from '@/ui-kit/AppText'
import { useStyles } from '@/ui-kit/utils/styles'

import { City } from '@/core/address'
import { apiQueryClient } from '@/core/api'
import { defaultAppStorage } from '@/core/storage'

import { IncidentCard } from '../components/IncidentCard'
import { convertImpactedLocationToCardLocation } from '../utils/incident-card-locations-convert'

export interface RelatedIncidentsSectionProps {
    isVisible: boolean
    excludedIncidentIds: string[]
}

export function RelatedIncidentsSection({
    isVisible,
    excludedIncidentIds,
}: RelatedIncidentsSectionProps) {
    const styles = useStyles(stylesheet)
    const [translate] = useTranslation()

    const { value: selectedCity } = useStorageItem(defaultAppStorage, 'selectedCity')

    const query = apiQueryClient.useQuery(
        'get',
        '/frontend-api/v1/incidents/related',
        { params: { query: { city: selectedCity! } } },
        { refetchInterval: 12000, enabled: Boolean(selectedCity) },
    )

    const cityName = selectedCity ? translate(`cities.${selectedCity}`) : null

    const incidents = query.data?.filter(
        incident => !excludedIncidentIds.includes(incident.id),
    )

    if (!isVisible || !query.isSuccess || !cityName || !incidents?.length) {
        return null
    }

    return (
        <Animated.View entering={FadeIn.duration(300)} style={styles.section}>
            <AppText variant="headingLevel2" style={styles.heading}>
                {translate('homePage.relatedIncidents.heading', { city: cityName })}
            </AppText>

            <View style={styles.incidentsList}>
                {incidents.map(incident => (
                    <IncidentCard
                        key={incident.id}
                        incident={incident}
                        locations={incident.impactedLocations.map((location, index) =>
                            convertImpactedLocationToCardLocation(location, index),
                        )}
                    />
                ))}
            </View>
        </Animated.View>
    )
}

const stylesheet = () =>
    StyleSheet.create({
        section: {
            marginTop: 68,
        },

        heading: {
            marginBottom: 27,
        },

        incidentsList: {
            gap: 12,
        },
    })
