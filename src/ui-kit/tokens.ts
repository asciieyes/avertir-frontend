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
        backgroundTransparent: 'rgba(255, 255, 255, 0)',
        backgroundGlass: 'rgba(255, 255, 255, 0.3)',
        backgroundGlassDense: 'rgba(255, 255, 255, 0.86)',
        backgroundSheet: 'rgba(255, 255, 255, 0.98)',
        backgroundOverlay: 'rgba(0, 0, 0, 0.2)',
        backgroundContrast: '#000000',
        backgroudSecondary: '#EFEFEF',
        backgroundTertiary: '#FAFAFA',
        backgroundTintedLight: '#F4F8FF',
        backgroundTinted: '#F0F5FF',
        borderSubtle: '#E7E7E7',
        borderPrimary: '#000000',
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
