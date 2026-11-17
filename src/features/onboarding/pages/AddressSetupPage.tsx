import { getTimeZone } from 'react-native-localize'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { StaticScreenProps, useNavigation } from '@react-navigation/native'
import { useTranslation } from 'react-i18next'

import { NAVIGATOR_NAMES } from '@/shared/page-names'
import { TimezoneName } from '@/shared/utils/timezone'
import { tryCatchAsync } from '@/shared/result-pattern'
import { AppLogger } from '@/shared/logging'

import { AppText } from '@/ui-kit/AppText'
import { useStyles } from '@/ui-kit/utils/styles'
import { AppButton } from '@/ui-kit/AppButton'

import { Address, City } from '@/core/address'
import { Language } from '@/core/i18n'
import { initializeNotifications } from '@/core/push-notifications'
import { useSnackbarsStore } from '@/core/snackbars'
import { defaultAppStorage, secureAppStorage } from '@/core/storage'

import { useRegistrationMutation } from '../api/registration'
import { AddedAddressItem } from '../components/AddedAddressItem'
import { AddressFormView } from '../views/AddressForm'

export type AddressSetupPageParams = {
    city: City
}

const logger = new AppLogger('app/onboarding/address-setup')

const MAX_ADDRESSES = 4

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    const showSnackbar = useSnackbarsStore(state => state.showSnackbar)

    const styles = useStyles(stylesheet)

    const [translate, i18n] = useTranslation()

    const { reset } = useNavigation()

    const registrationMutation = useRegistrationMutation()

    const [isSaving, setIsSaving] = useState(false)

    const [addresses, setAddresses] = useState<Address[]>([])
    const isAddressLimitReached = addresses.length >= MAX_ADDRESSES

    function handleAddressAdd(address: Address) {
        const isAlreadyAdded = addresses.some(({ id }) => id === address.id)

        if (isAlreadyAdded || isAddressLimitReached) {
            return
        }

        setAddresses([...addresses, address])
    }

    function handleAddressRemove(addressId: string) {
        setAddresses(addresses.filter(({ id }) => id !== addressId))
    }

    async function handleSave() {
        setIsSaving(true)

        try {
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

            const notificationsResult = await initializeNotifications()

            if (
                !notificationsResult.ok &&
                notificationsResult.error.name === 'permission-denied-error'
            ) {
                showSnackbar({
                    text: translate(
                        'onboarding.addressSetupPage.permissionDeniedError',
                    ),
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
                        subscribedAddresses: addresses,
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

            logger.setTag('userId', registrationResult.value.newUserId)
            logger.logInfo('Successful registration')

            await defaultAppStorage.setMultipleItems({
                isOnboardingCompleted: true,
                notificationToken,
                subscribedAddresses: addresses,
                selectedCity: route.params.city,
            })
            await secureAppStorage.setItem(
                'sessionToken',
                registrationResult.value.sessionToken,
            )

            reset({ routes: [{ name: NAVIGATOR_NAMES.HOME }] })
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <>
            <View style={styles.mainTopContainer}>
                <AppText variant="headingLevel1">
                    {translate('onboarding.addressSetupPage.heading')}
                </AppText>

                <View style={styles.formContainer}>
                    <AddressFormView
                        city={route.params.city}
                        isAddDisabled={isAddressLimitReached}
                        onAdd={handleAddressAdd}
                    />
                </View>
            </View>

            <View style={styles.bottomContainer}>
                <View style={styles.addedAddresses}>
                    {addresses.map(address => (
                        <AddedAddressItem
                            key={address.id}
                            address={address}
                            onRemove={() => handleAddressRemove(address.id)}
                        />
                    ))}
                </View>

                <AppButton
                    isDisabled={addresses.length === 0}
                    isLoading={isSaving}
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

        addedAddresses: {
            gap: 7,
            marginBottom: 10,
            paddingInline: 10,
        },

        bottomContainer: {
            marginTop: 'auto',
            marginInline: 12,
            marginBottom: 12,
        },
    })
