import { AppText } from '@/shared/ui-kit/AppText'
import { AppTextInput } from '@/shared/ui-kit/AppTextInput'
import { useDebouncedValue } from '@/app/utils/debounce'
import { City } from '@/shared/frontend-api-client/v1'
import { useStyles } from '@/shared/styles'
import { StaticScreenProps, useNavigation } from '@react-navigation/native'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ScrollView, StyleSheet, View } from 'react-native'
import { AddressItem } from '../components/AddressItem'
import { AddressListLoadingSkeleton } from '../components/AddressListLoadingSkeleton'
import { initializeNotifications } from '@/app/modules/push-notifications'
import { useSnackbarsStore } from '@/app/modules/snackbars'
import { AppButton } from '@/shared/ui-kit/AppButton'
import { useAddressSelection } from '../hooks/address-selection'
import { appStorage } from '@/app/utils/storage'
import { NAVIGATOR_NAMES } from '@/app/utils/navigation/constants'
import { useAddressesQuery } from '../api/addresses'
import { useRegistrationMutation } from '../api/registration'
import { tryCatchAsync } from '@/shared/result-pattern'

export type AddressSetupPageParams = {
    city: City
}

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    const showSnackbar = useSnackbarsStore(state => state.showSnackbar)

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

    const [isRegistrationPending, setIsRegistrationPending] = useState(false)

    const {
        selectedAddresses,
        notSelectedFetchedAddresses,
        selectAddress,
        unselectedAddress,
    } = useAddressSelection(addressesQuery.data?.addressSuggestions)

    async function handleSave() {
        setIsRegistrationPending(true)

        const notificationsResult = await initializeNotifications()

        if (!notificationsResult.ok) {
            showSnackbar(
                {
                    text: translate(
                        'onboarding.addressSetupPage.permissionDeniedError',
                    ),
                    variant: 'critical',
                    durationMilliseconds: 3500,
                },
            )

            setIsRegistrationPending(false)

            return
        }

        const { notificationToken } = notificationsResult.value

        const registrationResult = await tryCatchAsync(() =>
            registrationMutation.mutateAsync({
                body: {
                    notificationToken,
                    subscribedAddresses: selectedAddresses,
                },
            }),
        )

        if (!registrationResult.ok) {
            showSnackbar(
                {
                    text: translate('onboarding.addressSetupPage.genericError'),
                    variant: 'critical',
                    durationMilliseconds: 3500,
                },
            )

            console.error(
                'Failed to send registration request:',
                registrationResult.error,
            )

            setIsRegistrationPending(false)

            return
        }

        await appStorage.setMultipleItems({
            isOnboardingCompleted: true,
            notificationToken,
            subscribedAddresses: selectedAddresses,
        })

        reset({ routes: [{ name: NAVIGATOR_NAMES.HOME }] })

        setIsRegistrationPending(false)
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
                    isDisabled={selectedAddresses.length === 0}
                    isLoading={isRegistrationPending}
                    onPress={handleSave}
                >
                    {translate('onboarding.addressSetupPage.saveButton')}
                </AppButton>
            </View>
        </>
    )
}

const stylesheet = () =>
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
