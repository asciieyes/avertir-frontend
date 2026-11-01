import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useState } from 'react'
import { StyleSheet, TextInput } from 'react-native'

interface AppTextInputProps {
    value?: string
    placeholder?: string
    onChangeText?: (newValue: string) => void
    onFocus?: VoidFunction
    onBlur?: VoidFunction
}

export function AppTextInput({
    value,
    placeholder,
    onChangeText,
    onFocus,
    onBlur,
}: AppTextInputProps) {
    const styles = useStyles(stylesheet)

    const { theme } = useAppTheme()

    const [isFocused, setIsFocused] = useState(false)

    function onInputFocus() {
        setIsFocused(true)
        onFocus?.()
    }

    function onInputBlur() {
        setIsFocused(false)
        onBlur?.()
    }

    return (
        <TextInput
            style={{
                ...styles.textInput,
                ...(isFocused ? styles.textInputFocused : {}),
            }}
            placeholder={placeholder}
            placeholderTextColor={theme.colors.textSecondary}
            value={value}
            onChangeText={onChangeText}
            onFocus={onInputFocus}
            onBlur={onInputBlur}
        />
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        textInput: {
            fontFamily: theme.fonts.primaryRegular,
            fontSize: 14,
            padding: 12,
            borderColor: theme.colors.textPrimary,
            backgroundColor: theme.colors.background,
            borderWidth: 1,

            outlineColor: 'transparent',
            outlineWidth: 0,
            outlineStyle: 'solid',
        },

        textInputFocused: {
            borderColor: theme.colors.brandPrimary,
        },
    })
