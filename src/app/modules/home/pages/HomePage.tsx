import { AppText } from '@/shared/ui-kit/AppText'
import { StylesParameters, useStyles } from '@/shared/styles'
import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export function HomePage() {
    const styles = useStyles(stylesheet)

    return (
        <View style={styles.container}>
            <SafeAreaView>
                <View style={styles.mainContentWrapper}>
                    <AppText variant="headingLevel1" style={styles.heading}>
                        Incidents
                    </AppText>

                    <View style={styles.incidentsList}>

                    </View>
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
    })
