import { Result, ResultError } from '@/shared/result-pattern'
import { getApp } from '@react-native-firebase/app'
import {
    getMessaging,
    Messaging,
    AuthorizationStatus,
    requestPermission,
    getToken,
} from '@react-native-firebase/messaging'

interface PermissionDeniedError extends ResultError {
    name: 'persmission-denied-error'
}

async function requestNotificationsPermission(messaging: Messaging) {
    const authStatus = await requestPermission(messaging)

    const areNotificationsEnabled =
        authStatus === AuthorizationStatus.AUTHORIZED ||
        authStatus === AuthorizationStatus.PROVISIONAL

    return { areNotificationsEnabled, authStatus }
}

export async function initializeNotifications(): Promise<
    Result<{ notificationToken: string }, PermissionDeniedError>
> {
    const app = getApp()
    const messaging = getMessaging(app)

    const { areNotificationsEnabled, authStatus } =
        await requestNotificationsPermission(messaging)

    if (!areNotificationsEnabled) {
        return {
            ok: false,
            error: {
                name: 'persmission-denied-error',
                debugMessage: 'Permission denied by user. Auth status: ' + authStatus,
            },
        }
    }

    const token = await getToken(messaging)

    return { ok: true, value: { notificationToken: token } }
}
