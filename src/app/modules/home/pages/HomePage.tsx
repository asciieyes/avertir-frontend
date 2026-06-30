import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppText } from '@/ui-kit/AppText'
import { AppSpinner } from '@/ui-kit/AppSpinner'
import { StylesParameters, useStyles } from '@/shared/styles'
import { frontendApiV1Client } from '@/app/utils/api'
import { IncidentCard } from '../components/IncidentCard'

export function HomePage() {
    const styles = useStyles(stylesheet)

    const query = frontendApiV1Client.useQuery(
        'get',
        '/frontend-api/v1/incidents/',
        {},
        { refetchInterval: 7000 },
    )

    return (
        <View style={styles.container}>
            <SafeAreaView>
                <View style={styles.mainContentWrapper}>
                    <AppText variant="headingLevel1" style={styles.heading}>
                        Incidents
                    </AppText>

                    {query.isLoading && (
                        <View style={styles.loaderContainer}>
                            <AppSpinner width={44} height={44} />
                        </View>
                    )}

                    {query.isSuccess && (
                        <View style={styles.incidentsList}>
                            {query.data.map(incident => (
                                <IncidentCard key={incident.id} incident={incident} />
                            ))}
                        </View>
                    )}
                </View>
            </SafeAreaView>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        container: {
            backgroundColor: theme.colors.background,
            flexGrow: 1,
        },

        mainContentWrapper: {
            paddingLeft: 20,
            paddingRight: 20,
            paddingTop: 16,
            paddingBottom: 16,
        },

        heading: {
            marginBottom: 27,
        },

        incidentsList: {
            gap: 8,
        },

        loaderContainer: {
            marginTop: 20,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        },
    })
