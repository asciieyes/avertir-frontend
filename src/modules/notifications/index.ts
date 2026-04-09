import messaging from '@react-native-firebase/messaging'
import { Platform, PermissionsAndroid } from 'react-native'

export async function requestNotificationPermission(): Promise<boolean> {
    if (Platform.OS === 'ios') {
        const authStatus = await messaging().requestPermission()
        const enabled =
            authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
            authStatus === messaging.AuthorizationStatus.PROVISIONAL

        console.log('iOS Authorization status:', authStatus)
        return enabled
    }

    if (Platform.OS === 'android') {
        if (Platform.Version >= 33) {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
            )
            return granted === PermissionsAndroid.RESULTS.GRANTED
        }
        return true // Android < 13 doesn't require runtime permission
    }

    return false
}

/**
 * Initializes notification services via Firebase
 * @returns Notification token
 */
export async function initializeNotifications() {
    await messaging().registerDeviceForRemoteMessages()
    const token = await messaging().getToken()

    return token
}

export async function checkIfNotificationsAllowed(): Promise<boolean> {
    const authStatus = await messaging().hasPermission()
    return (
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL
    )
}
