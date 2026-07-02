import * as Notifications from 'expo-notifications'
import { QueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { AppLogger } from '@/app/utils/logging'
import { apiQueryClient } from '@/app/utils/api'
import { defaultAppStorage } from '@/app/utils/storage'
import { useSnackbarsStore } from '@/app/modules/snackbars'
import { initializeNotifications } from './initialize'
import { tryCatchAsync } from '@/shared/result-pattern'

const logger = new AppLogger('app/push-notifications/refresh-push')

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

    async function refreshPushToken() {
        Notifications.addPushTokenListener(refreshPushToken)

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
                durationMilliseconds: 13000,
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
                durationMilliseconds: 13000,
            })

            return
        }

        const newNotificationToken = initializationResult.value.notificationToken

        syncNewNotificationToken(newNotificationToken)
    }

    async function syncNewNotificationToken(newNotificationToken: string) {
        const currentNotificationToken =
            await defaultAppStorage.getItem('notificationToken')

        if (currentNotificationToken === newNotificationToken) {
            logger.logDebug("Token hasn't changed, skipping refresh")
            return
        }

        // Ignores the errors because errors are logged automatically in the React Query client
        await tryCatchAsync(() =>
            updateDeviceInfoMutation.mutateAsync({
                body: { notificationToken: newNotificationToken },
            }),
        )

        await defaultAppStorage.setItem('notificationToken', newNotificationToken)

        logger.logDebug('Succesfully refreshed notification token')
    }

    return { refreshPushToken }
}
