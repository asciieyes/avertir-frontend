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
import {
    initializeNotifications,
    requestNotificationPermission,
} from '@/modules/notifications'
import { useAddressesQuery } from '../api/addresses'
import { useRegistrationMutation } from '../api/registration'

export type AddressSetupPageParams = {
    city: City
}

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const { reset } = useNavigation()

    const [addressSearchQuery, setAddressSearchQuery] = useState('')
    const debouncedAddressSearchQuery = useDebouncedValue(addressSearchQuery, 600)

    const addressesQuery = useAddressesQuery(
        debouncedAddressSearchQuery,
        route.params.city,
    )
    const registrationMutation = useRegistrationMutation()

    const [isLoading, setIsLoading] = useState(false)

    const {
        selectedAddresses,
        notSelectedFetchedAddresses,
        selectAddress,
        unselectedAddress,
    } = useAddressSelection(addressesQuery.data?.addressSuggestions)

    async function handleSave() {
        setIsLoading(true)

        try {
            const hasNotificationPermission = await requestNotificationPermission()
            if (hasNotificationPermission) {
                console.log('Notifications enabled')
            } else {
                console.warn('Notifications access denied')
            }

            const notificationToken = await initializeNotifications()

            await registrationMutation.mutateAsync({
                body: { notificationToken, subscribedAddresses: selectedAddresses },
            })

            if (!!registrationMutation.data?.id) {
                await appStorage.setItem('isOnboardingCompleted', true)
                await appStorage.setItem('subscribedAddresses', selectedAddresses)

                await appStorage.setMultipleItems({
                    isOnboardingCompleted: true,
                    notificationToken,
                    subscribedAddresses: selectedAddresses,
                })

                reset({ routes: [{ name: NAVIGATOR_NAMES.HOME }] })
            }
        } finally {
            setIsLoading(false)
        }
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
