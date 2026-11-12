import { TextStyle, ViewStyle } from 'react-native'
import { StylesParameters } from '@/ui-kit/utils/styles'

export function createInputBaseStyles({ theme }: StylesParameters) {
    return {
        inputBox: {
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderWidth: 1,
            borderColor: theme.colors.textPrimary,
            backgroundColor: theme.colors.background,
        } satisfies ViewStyle,

        inputBoxActive: {
            borderColor: theme.colors.brandPrimary,
        } satisfies ViewStyle,

        inputBoxDisabled: {
            opacity: 0.4,
        } satisfies ViewStyle,

        inputText: {
            fontFamily: theme.fonts.primaryRegular,
            fontSize: 14,
            color: theme.colors.textPrimary,
        } satisfies TextStyle,

        inputPlaceholderText: {
            color: theme.colors.textSecondary,
        } satisfies TextStyle,
    }
}
