import { useTranslation } from 'react-i18next'
import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppText } from '@/ui-kit/AppText'
import { AppSpinner } from '@/ui-kit/AppSpinner'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { apiQueryClient } from '@/core/api'
import { IncidentCard } from '../components/IncidentCard'

export function HomePage() {
    const styles = useStyles(stylesheet)
    const [translate] = useTranslation()

    const query = apiQueryClient.useQuery(
        'get',
        '/frontend-api/v1/incidents/',
        {},
        { refetchInterval: 12000 },
    )

    return (
        <View style={styles.container}>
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
