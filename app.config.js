export default {
    expo: {
        name: 'avertir',
        slug: 'avertir',
        version: '1.0.2',
        orientation: 'portrait',
        icon: './assets/images/icon.png',
        userInterfaceStyle: 'light',
        newArchEnabled: true,
        splash: {
            image: './assets/images/splash-icon.png',
            resizeMode: 'contain',
            backgroundColor: '#ffffff',
        },
        ios: {
            supportsTablet: true,
            bundleIdentifier: 'com.avertir.avertir',
        },
        android: {
            package: 'com.avertir.avertir',
            adaptiveIcon: {
                foregroundImage: './assets/images/adaptive-icon.png',
                backgroundColor: '#ffffff',
            },
            edgeToEdgeEnabled: true,
            predictiveBackGestureEnabled: false,
            googleServicesFile:
                process.env.GOOGLE_SERVICES_JSON ?? './google-services.json',
        },
        web: {
            favicon: './assets/images/favicon.png',
        },
        plugins: [
            'expo-font',
            '@react-native-firebase/app',
            'expo-secure-store',
            [
                '@sentry/react-native/expo',
                {
                    url: 'https://sentry.io/',
                    note: 'Use SENTRY_AUTH_TOKEN env to authenticate with Sentry.',
                    project: 'avertir-mobile-app',
                    organization: process.env.SENTRY_ORGANIZATION,
                },
            ],
        ],
        extra: {
            eas: {
                projectId: '80945c0c-3168-4ed8-91b0-b22509f258ba',
            },
        },
        updates: {
            url: 'https://u.expo.dev/80945c0c-3168-4ed8-91b0-b22509f258ba',
        },
        runtimeVersion: {
            policy: 'fingerprint',
        },
    },
}
