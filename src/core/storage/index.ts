import { Address } from '@/core/address'
import { DefaultStorage, SecureStorage } from '@/shared/storage'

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
