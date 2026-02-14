import { useFonts } from 'expo-font'

export const SUISSE_INTL_BOLD = 'SuisseIntl-Bold'
export const SUISSE_INTL_REGULAR = 'SuisseIntl-Regular'

export function useAppFonts() {
    const [areFontsLoaded] = useFonts({
        [SUISSE_INTL_BOLD]: require('../../../../assets/fonts/suisse-intl-bold.ttf'),
        [SUISSE_INTL_REGULAR]: require('../../../../assets/fonts/suisse-intl-regular.ttf'),
    })

    return { areFontsLoaded }
}
