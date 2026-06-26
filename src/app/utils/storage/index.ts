import { Address } from '@/core/address'
import { DefaultStorage } from './default-storage'
import { SecureStorage } from './secure-storage'

export { useAppStorageItem } from './hooks'

type DefaultStorageData = {
    subscribedAddresses: Address[]
    isOnboardingCompleted: boolean
    notificationToken: string
}

type SecureStoragedata = {
    sessionToken: string
}

export const defaultAppStorage = new DefaultStorage<DefaultStorageData>()
export const secureAppStorage = new SecureStorage<SecureStoragedata>()
