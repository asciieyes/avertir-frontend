import { AppText } from '@/shared/ui-kit/AppText'
import { StylesParameters, useStyles } from '@/shared/styles'
import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Incident } from '@/core/incidents/types'
import { IncidentCard } from '../components/IncidentCard'

// TODO: replace with incidents loaded from the API (data loading out of scope)
const HOUR = 60 * 60 * 1000
const now = Date.now()

const SAMPLE_INCIDENTS: Incident[] = [
    {
        id: '1',
        type: 'WATER_OUTAGE',
        startDate: new Date(now - HOUR).toISOString(),
        endDate: new Date(now + 2 * HOUR).toISOString(),
        dataSourceUrl: 'https://example.com',
        status: 'ONGOING',
        impactedCity: 'Belgrade',
        impactedAddresses: [
            {
                id: 'a1',
                city: 'Belgrade',
                country: 'Serbia',
                street: 'Borska',
                addressNumber: '5',
            },
        ],
    },
    {
        id: '2',
        type: 'POWER_OUTAGE',
        startDate: new Date(now + 4 * HOUR).toISOString(),
        endDate: new Date(now + 7 * HOUR).toISOString(),
        dataSourceUrl: 'https://example.com',
        status: 'ONGOING',
        impactedCity: 'Belgrade',
        impactedAddresses: [
            {
                id: 'a2',
                city: 'Belgrade',
                country: 'Serbia',
                street: 'Terazije',
                addressNumber: '31',
            },
        ],
    },
    {
        id: '3',
        type: 'WATER_OUTAGE',
        startDate: new Date(now + 72 * HOUR).toISOString(),
        endDate: new Date(now + 75 * HOUR).toISOString(),
        dataSourceUrl: 'https://example.com',
        status: 'ONGOING',
        impactedCity: 'Amsterdam',
        impactedAddresses: [
            {
                id: 'a3',
                city: 'Amsterdam',
                country: 'Netherlands',
                street: 'Damrak',
                addressNumber: '70',
            },
        ],
    },
]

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
                        {SAMPLE_INCIDENTS.map((incident) => (
                            <IncidentCard key={incident.id} incident={incident} />
                        ))}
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
            gap: 14,
        },
    })
