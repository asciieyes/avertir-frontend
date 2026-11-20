import { useTranslation } from 'react-i18next'
import { useNavigation } from '@react-navigation/native'
import { ScrollView, StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { NAVIGATOR_NAMES, PAGE_NAMES } from '@/shared/page-names'

import { AppText } from '@/ui-kit/AppText'
import { AppSpinner } from '@/ui-kit/AppSpinner'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { apiQueryClient } from '@/core/api'
import { IncidentCard } from '../components/IncidentCard'
import { convertAddressToCardLocation } from '../utils/incident-card-locations-convert'
import { RelatedIncidentsSection } from '../views/RelatedIncidentsSection'

export function HomePage() {
    const styles = useStyles(stylesheet)
    const [translate] = useTranslation()
    const navigation = useNavigation()

    const query = apiQueryClient.useQuery(
        'get',
        '/frontend-api/v1/incidents/',
        {},
        { refetchInterval: 12000 },
    )

    function navigateToIncidentDetails(incidentId: string) {
        navigation.navigate(NAVIGATOR_NAMES.INCIDENT_DETAILS, {
            screen: PAGE_NAMES.INCIDENT_DETAILS,
            params: { incidentId },
        })
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
        >
            <SafeAreaView>
                <View style={styles.mainContentWrapper}>
                    <AppText variant="headingLevel1" style={styles.heading}>
                        {translate('homePage.heading')}
                    </AppText>

                    {query.isLoading && (
                        <View style={styles.loaderContainer}>
                            <AppSpinner width={44} height={44} />
                        </View>
                    )}

                    {query.isError && (
                        <AppText variant="body" style={styles.placeholder}>
                            {translate('homePage.errorPlaceholder')}
                        </AppText>
                    )}

                    {query.isSuccess && query.data.length === 0 && (
                        <AppText variant="body" style={styles.placeholder}>
                            {translate('homePage.emptyPlaceholder')}
                        </AppText>
                    )}

                    {query.isSuccess && query.data.length > 0 && (
                        <View style={styles.incidentsList}>
                            {query.data.map(incident => (
                                <IncidentCard
                                    key={incident.id}
                                    incident={incident}
                                    locations={incident.impactedAddresses.map(
                                        convertAddressToCardLocation,
                                    )}
                                    onPress={() =>
                                        navigateToIncidentDetails(incident.id)
                                    }
                                />
                            ))}
                        </View>
                    )}

                    <RelatedIncidentsSection
                        isVisible={query.isSuccess}
                        excludedIncidentIds={
                            query.data?.map(incident => incident.id) ?? []
                        }
                    />
                </View>
            </SafeAreaView>
        </ScrollView>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        container: {
            backgroundColor: theme.colors.background,
        },

        scrollContent: {
            flexGrow: 1,
        },

        mainContentWrapper: {
            paddingLeft: 20,
            paddingRight: 20,
            paddingTop: 16,
            paddingBottom: 16,
        },

        heading: {
            marginBottom: 17,
        },

        incidentsList: {
            gap: 12,
        },

        placeholder: {
            marginTop: 6,
            color: theme.colors.textSecondary,
        },

        loaderContainer: {
            marginTop: 20,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        },
    })
