import * as Notifications from 'expo-notifications'
import { Platform } from 'react-native'

import { Result, ResultError } from '@/shared/result-pattern'
import { PushNotificationChannelId } from './types'

interface PermissionDeniedError extends ResultError {
    name: 'permission-denied-error'
}

interface AndroidNotificationChannelError extends ResultError {
    name: 'android-notification-channel-error'
    channelId: PushNotificationChannelId
}

type NotificationInitializationError =
    | PermissionDeniedError
    | AndroidNotificationChannelError

export async function initializeNotifications(): Promise<
    Result<{ notificationToken: string }, NotificationInitializationError>
> {
    const currentPermissions = await Notifications.getPermissionsAsync()

    const updatedPermissions =
        currentPermissions.status === 'granted'
            ? currentPermissions
            : await Notifications.requestPermissionsAsync()

    if (updatedPermissions.status !== 'granted') {
        return {
            ok: false,
            error: {
                name: 'permission-denied-error',
                debugMessage: `Push notification permission denied. Status: ${updatedPermissions.status}`,
            },
        }
    }

    if (Platform.OS === 'android') {
        const incidentsChannel = await Notifications.setNotificationChannelAsync(
            PushNotificationChannelId.INCIDENTS,
            {
                importance: Notifications.AndroidImportance.HIGH,
                description: 'Important incident notifications',
                name: 'Incidents',
                bypassDnd: true,
                enableLights: true,
                enableVibrate: true,
                sound: 'default',
                showBadge: true,
            },
        )

        if (incidentsChannel === null) {
            return {
                ok: false,
                error: {
                    name: 'android-notification-channel-error',
                    debugMessage: `Failed to create Android notification channel "${PushNotificationChannelId.INCIDENTS}"`,
                    channelId: PushNotificationChannelId.INCIDENTS,
                },
            }
        }
    }

    const token = (await Notifications.getDevicePushTokenAsync()).data

    return { ok: true, value: { notificationToken: token } }
}
