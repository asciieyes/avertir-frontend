import { registerRootComponent } from 'expo'
import Constants from 'expo-constants'

import App from '@/App'
import { initializeI18n } from './modules/i18n'

async function initializeApp() {
    await initializeI18n()

    // registerRootComponent calls AppRegistry.registerComponent('main', () => App);
    // It also ensures that whether you load the app in Expo Go or in a native build,
    // the environment is set up appropriately
    if (Constants.expoConfig?.extra?.isStorybookEnabled === 'true') {
        registerRootComponent((await import('../.rnstorybook')).default)
    } else {
        registerRootComponent(App)
    }
}

initializeApp()
