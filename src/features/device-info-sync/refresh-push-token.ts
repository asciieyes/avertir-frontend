import { useEffect } from 'react'
import { QueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { AppLogger } from '@/shared/logging'

import { apiQueryClient } from '@/core/api'
import { defaultAppStorage } from '@/core/storage'
import { useSnackbarsStore } from '@/core/snackbars'
import { initializeNotifications } from '@/core/push-notifications'

const logger = new AppLogger('features/push-token-refresh')

export function usePushTokenRefresh(queryClient: QueryClient) {
    const showSnackbar = useSnackbarsStore(state => state.showSnackbar)
    const [translate] = useTranslation()

    const updateDeviceInfoMutation = apiQueryClient.useMutation(
        'patch',
        '/frontend-api/v1/devices/current',
        {
            retry: 2,
            meta: {
                loggingBaseErrorMessage:
                    'Failed to update notification token via API',
            },
        },
        queryClient,
    )

    async function syncNewNotificationToken(newNotificationToken: string) {
        const currentNotificationToken =
            await defaultAppStorage.getItem('notificationToken')

        if (currentNotificationToken === newNotificationToken) {
            logger.logDebug("Token hasn't changed, skipping refresh")
            return
        }

        // TODO: add tests - a failed sync must not store the token
        try {
            await updateDeviceInfoMutation.mutateAsync({
                body: { notificationToken: newNotificationToken },
            })

            await defaultAppStorage.setItem('notificationToken', newNotificationToken)

            logger.logDebug('Succesfully refreshed notification token')
        } catch {
            logger.logDebug(
                'Notification token refresh failed, retrying on next boot',
            )
        }
    }

    async function doInitialSync() {
        logger.logInfo('Initial push token sync')

        const isOnboardingCompleted = await defaultAppStorage.getItem(
            'isOnboardingCompleted',
        )

        if (!isOnboardingCompleted) {
            return
        }

        const initializationResult = await initializeNotifications()

        if (
            !initializationResult.ok &&
            initializationResult.error.name === 'permission-denied-error'
        ) {
            logger.logError(
                `Failed to refresh push notif token due to permission issues: ${initializationResult.error.debugMessage}`,
            )

            showSnackbar({
                text: translate('pushNotifications.refreshPermissionError'),
                variant: 'critical',
                durationMilliseconds: 16000,
            })

            return
        }

        if (!initializationResult.ok) {
            logger.logError(
                `Failed to refresh push notif token. ${initializationResult.error.name}: ${initializationResult.error.debugMessage}`,
            )

            showSnackbar({
                text: translate('pushNotifications.refreshGenericError'),
                variant: 'critical',
                durationMilliseconds: 16000,
            })

            return
        }

        const newNotificationToken = initializationResult.value.notificationToken

        await syncNewNotificationToken(newNotificationToken)
    }

    useEffect(() => {
        // TODO: consider a push token listener for tokens rotated while the app is running
        doInitialSync()
    }, [])
}
