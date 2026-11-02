export const SUISSE_INTL_BOLD = 'SuisseIntl-Bold'
export const SUISSE_INTL_REGULAR = 'SuisseIntl-Regular'

export const FONTS = {
    [SUISSE_INTL_BOLD]: require('@assets/fonts/suisse-intl-bold.ttf'),
    [SUISSE_INTL_REGULAR]: require('@assets/fonts/suisse-intl-book.ttf'),
}

export const NORMAL_LIGHT_THEME = {
    colors: {
        brandPrimary: '#005FFF',
        background: '#FFFFFF',
        /** Purplish tint that balances out the unconfigurable blue color saturation in expo-blur */
        backgroundGlassTintedOverlay: 'rgba(240,230,255,0.33)', 
        backgroundContrast: '#000000',
        backgroudSecondary: '#EFEFEF',
        backgroundTertiary: '#FAFAFA',
        backgroundTintedLight: '#F4F8FF',
        backgroundTinted: '#F0F5FF',
        textPrimary: '#000000',
        textPrimaryInverse: '#FFFFFF',
        textSecondary: '#8C8C8C',
        textHighlight: '#005FFF',
        criticalTint: '#FBD8DB',
        critical: '#EA3A49',
    },
    fonts: {
        primaryRegular: SUISSE_INTL_REGULAR,
        primaryBold: SUISSE_INTL_BOLD,
    },
}
