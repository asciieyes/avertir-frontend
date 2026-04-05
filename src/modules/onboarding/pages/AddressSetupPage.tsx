import { AppText } from '@/components/ui/AppText'
import { AppTextInput } from '@/components/ui/AppTextInput'
import { useDebouncedValue } from '@/lib/debounce'
import {
    AddressSearchResponseItem,
    City,
    frontendApiV1Client,
} from '@/lib/frontend-api-client/v1'
import { StylesParameters, useStyles } from '@/lib/styles'
import { StaticScreenProps, useNavigation } from '@react-navigation/native'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { AddressItem } from '../components/AddressItem'
import { AddressListLoadingSkeleton } from '../components/AddressListLoadingSkeleton'
import { AppButton } from '@/components/ui/AppButton'
import { useAddressSelection } from '../hooks/address-selection'
import { appStorage } from '@/lib/storage'
import { NAVIGATOR_NAMES, PAGE_NAMES } from '@/lib/navigation/constants'

export type AddressSetupPageParams = {
    city: City
}

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const { navigate } = useNavigation()

    const [addressSearchQuery, setAddressSearchQuery] = useState('')
    const debouncedAddressSearchQuery = useDebouncedValue(addressSearchQuery, 600)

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

    const {
        selectedAddresses,
        notSelectedFetchedAddresses,
        selectAddress,
        unselectedAddress,
    } = useAddressSelection(addressesQuery.data?.addressSuggestions)

    async function handleSave() {
        appStorage.setItem('isOnboardingCompleted', true)
        appStorage.setItem('subscribedAddresses', selectedAddresses)
        navigate(NAVIGATOR_NAMES.HOME, {
            screen: PAGE_NAMES.HOME,
        })
    }

    return (
        <>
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

                <ScrollView
                    style={styles.resultScrollView}
                    contentContainerStyle={styles.resultScrollViewContent}
                >
                    {selectedAddresses.length > 0 && (
                        <View
                            style={[styles.addressList, styles.selectedAddressList]}
                        >
                            {selectedAddresses.map(address => (
                                <AddressItem
                                    key={address.id}
                                    address={address}
                                    isSelected={true}
                                    onIsSelectedChange={() =>
                                        unselectedAddress(address)
                                    }
                                />
                            ))}
                        </View>
                    )}

                    {addressesQuery.status === 'pending' &&
                        addressesQuery.fetchStatus === 'fetching' && (
                            <AddressListLoadingSkeleton />
                        )}

                    {addressesQuery.status === 'error' && (
                        <Text>Error: {`${addressesQuery.error}`}</Text>
                    )}

                    {addressesQuery.status === 'success' && (
                        <View style={styles.addressList}>
                            {notSelectedFetchedAddresses?.map(address => (
                                <AddressItem
                                    key={address.id}
                                    address={address}
                                    isSelected={false}
                                    onIsSelectedChange={() => selectAddress(address)}
                                />
                            ))}
                        </View>
                    )}
                </ScrollView>
            </View>

            <View style={styles.nextButtonContainer}>
                <AppButton
                    disabled={selectedAddresses.length === 0}
                    onPress={handleSave}
                >
                    {translate('onboarding.addressSetupPage.saveButton')}
                </AppButton>
            </View>
        </>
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

        formContainer: {
            marginTop: 16,
            marginBottom: 12,
        },

        resultScrollView: {
            flex: 1,
        },

        resultScrollViewContent: {
            paddingBlock: 2,
        },

        addressList: {
            gap: 12,
            paddingInline: 1,
        },

        selectedAddressList: {
            marginBottom: 12,
        },

        nextButtonContainer: {
            marginTop: 'auto',
            marginInline: 12,
            marginBottom: 12,
        },
    })
