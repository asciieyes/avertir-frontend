import { useTranslation } from 'react-i18next'
import { ScrollView, StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Animated, { FadeIn } from 'react-native-reanimated'
import { StaticScreenProps, useNavigation } from '@react-navigation/native'

import { AppText } from '@/ui-kit/AppText'
import { AppSpinner } from '@/ui-kit/AppSpinner'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

import { useIncidentQuery } from '../api/incident'
import { BackButton } from '../components/BackButton'
import { IncidentDetailsHeader } from '../components/IncidentDetailsHeader'
import { IncidentLocationsPanel } from '../components/IncidentLocationsPanel'

export type IncidentDetailsPageParams = {
    incidentId: string
}

export function IncidentDetailsPage({
    route,
}: StaticScreenProps<IncidentDetailsPageParams>) {
    const styles = useStyles(stylesheet)
    const [translate] = useTranslation()
    const navigation = useNavigation()

    const query = useIncidentQuery(route.params.incidentId)

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
        >
            {query.isLoading && (
                <View style={styles.loaderContainer}>
                    <AppSpinner width={44} height={44} />
                </View>
            )}

            <SafeAreaView>
                <View style={styles.backButtonWrapper}>
                    <BackButton onPress={navigation.goBack} />
                </View>

                {query.isError && (
                    <AppText variant="body" style={styles.placeholder}>
                        {translate('incidentDetails.errorPlaceholder')}
                    </AppText>
                )}

                {query.isSuccess && (
                    <Animated.View entering={FadeIn.duration(200)}>
                        <View style={styles.headerWrapper}>
                            <IncidentDetailsHeader incident={query.data} />
                        </View>

                        <View style={styles.panelWrapper}>
                            <IncidentLocationsPanel
                                incidentType={query.data.type}
                                locations={query.data.impactedLocations}
                            />
                        </View>
                    </Animated.View>
                )}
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

        backButtonWrapper: {
            paddingHorizontal: 20,
            paddingTop: 16,
        },

        headerWrapper: {
            paddingHorizontal: 20,
        },

        panelWrapper: {
            paddingHorizontal: 10,
            marginTop: 40,
            paddingBottom: 16,
        },

        placeholder: {
            marginTop: 32,
            paddingHorizontal: 20,
            color: theme.colors.textPrimary,
        },

        loaderContainer: {
            ...StyleSheet.absoluteFill,
            justifyContent: 'center',
            alignItems: 'center',
        },
    })
