import { AppText } from '@/components/ui/AppText'
import { AppTextInput } from '@/components/ui/AppTextInput'
import { useDebouncedValue } from '@/lib/debounce'
import { City, frontendApiV1Client } from '@/lib/frontend-api-client/v1'
import { StylesParameters, useStyles } from '@/lib/styles'
import { StaticScreenProps } from '@react-navigation/native'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { AddressItem } from '../components/AddressItem'
import { AddressListLoadingSkeleton } from '../components/AddressListLoadingSkeleton'

export type AddressSetupPageParams = {
    city: City
}

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const [addressSearchQuery, setAddressSearchQuery] = useState('')
    const debouncedAddressSearchQuery = useDebouncedValue(addressSearchQuery, 300)

    const addressesQuery = frontendApiV1Client.useQuery(
        'get',
        '/api/v1/onboarding/addresses/',
        {
            params: {
                query: {
                    search_query: debouncedAddressSearchQuery,
                    city: route.params.city,
                },
            },
        },
        { enabled: debouncedAddressSearchQuery.length > 2, retry: 2 },
    )

    return (
        <View style={styles.mainTopContainer}>
            <AppText variant="headingLevel1">
                {translate('onboarding.addressSetupPage.heading')}
            </AppText>

            <View style={styles.formContainer}>
                <AppTextInput
                    placeholder={translate(
                        'onboarding.addressSetupPage.searchInputPlaceholder',
                    )}
                    value={addressSearchQuery}
                    onChangeText={setAddressSearchQuery}
                />
            </View>

            {addressesQuery.status === 'pending' && addressesQuery.fetchStatus === 'fetching' && <AddressListLoadingSkeleton />}

            {addressesQuery.status === 'error' && (
                    <Text>Error: {`${addressesQuery.error}`}</Text>
                )}

            {addressesQuery.status === 'success' && (
                <ScrollView style={styles.addressScrollView}>
                    <View style={styles.addressList}>
                        {addressesQuery.data.addressSuggestions.map(address => (
                            <AddressItem key={address.id} address={address} />
                        ))}
                    </View>
                </ScrollView>
            )}
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        mainTopContainer: {
            flex: 1,
            paddingInline: 28,
            paddingBlock: 32,
            display: 'flex',
            gap: 10,
        },

        heading: {
            fontSize: 34,
            lineHeight: 34,
            fontFamily: theme.fonts.primaryBold,
        },

        formContainer: {
            marginBlock: 16,
        },

        addressScrollView: {
            flex: 1,
        },

        addressList: {
            gap: 12,
            paddingBlock: 2,
        },

        nextButtonContainer: {
            marginTop: 'auto',
            marginInline: 12,
            marginBottom: 12,
        },
    })
