export const SUISSE_INTL_BOLD = 'SuisseIntl-Bold'
export const SUISSE_INTL_REGULAR = 'SuisseIntl-Regular'

export const FONTS = {
    [SUISSE_INTL_BOLD]: require('@assets/fonts/suisse-intl-bold.ttf'),
    [SUISSE_INTL_REGULAR]: require('@assets/fonts/suisse-intl-regular.ttf'),
}

export const NORMAL_LIGHT_THEME = {
    colors: {
        background: '#FFFFFF',
        backgroundGlass: 'rgba(256,256,256,0.33)',
        backgroundContrast: '#000000',
        backgroudSecondary: '#EFEFEF',
        backgroundTertiary: '#FAFAFA',
        backgroundTinted: '#F9F0F3',
        textPrimary: '#000000',
        textPrimaryInverse: '#FFFFFF',
        textSecondary: '#8C8C8C',
        brandPrimary: '#EA2966',
        brandSecondary: '#7588FF',
        brandPrimaryTint: 'rgba(234, 41, 102, 0.14)',
        criticalTint: '#FBD8DB',
        critical: '#EA3A49',
    },
    fonts: {
        primaryRegular: SUISSE_INTL_REGULAR,
        primaryBold: SUISSE_INTL_BOLD,
    },
}
