import { getTimeZone } from 'react-native-localize'
import { AppText } from '@/ui-kit/AppText'
import { AppTextInput } from '@/ui-kit/AppTextInput'
import { useDebouncedValue } from '@/app/utils/debounce'
import { useStyles } from '@/shared/styles'
import { City } from '@/core/address'
import { StaticScreenProps, useNavigation } from '@react-navigation/native'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Language } from '@/core/i18n'
import { ScrollView, StyleSheet, View } from 'react-native'
import { AddressItem } from '../components/AddressItem'
import { AddressListLoadingSkeleton } from '../components/AddressListLoadingSkeleton'
import { initializeNotifications } from '@/app/modules/push-notifications'
import { useSnackbarsStore } from '@/app/modules/snackbars'
import { AppButton } from '@/ui-kit/AppButton'
import { NAVIGATOR_NAMES } from '@/app/utils/navigation/constants'
import { useAddressesQuery } from '../api/addresses'
import { useRegistrationMutation } from '../api/registration'
import { tryCatchAsync } from '@/shared/result-pattern'
import { defaultAppStorage, secureAppStorage } from '@/app/utils/storage'
import { AppLogger } from '@/app/utils/logging'
import { useAddressSelection } from '../hooks/address-selection'
import { TimezoneName } from '@/shared/utils/timezone'

export type AddressSetupPageParams = {
    city: City
}

const logger = new AppLogger('app/onboarding/address-setup')

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    const showSnackbar = useSnackbarsStore(state => state.showSnackbar)

    const styles = useStyles(stylesheet)

    const [translate, i18n] = useTranslation()

    const { reset } = useNavigation()

    const [addressSearchQuery, setAddressSearchQuery] = useState('')
    const debouncedAddressSearchQuery = useDebouncedValue(addressSearchQuery, 600)

    const addressesQuery = useAddressesQuery(
        debouncedAddressSearchQuery,
        route.params.city,
    )

    const registrationMutation = useRegistrationMutation()

    const {
        selectedAddresses,
        notSelectedFetchedAddresses,
        selectAddress,
        unselectedAddress,
    } = useAddressSelection(addressesQuery.data?.addressSuggestions)

    async function handleSave() {
        const language = i18n.language as Language // TODO: manage typed language in a store

        const deviceTimezone = getTimeZone() as TimezoneName // TODO: validate instead of naive casting

        if (!deviceTimezone) {
            logger.logError('Failed to get device timezone')

            showSnackbar({
                text: translate('onboarding.addressSetupPage.timezoneError'),
                variant: 'critical',
                durationMilliseconds: 3500,
            })

            return
        }

        logger.setTag('timezone', deviceTimezone)
        logger.setTag('language', language)
        logger.setContext('device', { timezone: deviceTimezone })
        logger.setContext('user', { language })

        const notificationsResult = await initializeNotifications()

        if (
            !notificationsResult.ok &&
            notificationsResult.error.name === 'permission-denied-error'
        ) {
            showSnackbar({
                text: translate('onboarding.addressSetupPage.permissionDeniedError'),
                variant: 'critical',
                durationMilliseconds: 3500,
            })

            return
        }

        if (!notificationsResult.ok) {
            logger.logError(
                `${notificationsResult.error.name}: ${notificationsResult.error.debugMessage}`,
            )

            showSnackbar({
                text: translate('onboarding.addressSetupPage.genericError'),
                variant: 'critical',
                durationMilliseconds: 3500,
            })

            return
        }

        const { notificationToken } = notificationsResult.value

        const registrationResult = await tryCatchAsync(() =>
            registrationMutation.mutateAsync({
                body: {
                    notificationToken,
                    subscribedAddresses: selectedAddresses,
                    appLanguage: language,
                    deviceTimezone,
                },
            }),
        )

        if (!registrationResult.ok) {
            showSnackbar({
                text: translate('onboarding.addressSetupPage.genericError'),
                variant: 'critical',
                durationMilliseconds: 3500,
            })

            return
        }

        logger.setContext('user', { userId: registrationResult.value.newUserId })
        logger.logInfo('Successful registration')

        await defaultAppStorage.setMultipleItems({
            isOnboardingCompleted: true,
            notificationToken,
            subscribedAddresses: selectedAddresses,
        })
        await secureAppStorage.setItem(
            'sessionToken',
            registrationResult.value.sessionToken,
        )

        reset({ routes: [{ name: NAVIGATOR_NAMES.HOME }] })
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
                    isLoading={registrationMutation.isPending}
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
