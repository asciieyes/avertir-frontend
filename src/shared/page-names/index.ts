export const NAVIGATOR_NAMES = {
    ONBOARDING: 'onboarding-navigator',
    HOME: 'home-navigator',
} as const

export const PAGE_NAMES = {
    WELCOME: 'welcome',
    ADDRESS_SETUP: 'address-setup',
    HOME: 'home',
} as const

export type PageName = (typeof PAGE_NAMES)[keyof typeof PAGE_NAMES]
