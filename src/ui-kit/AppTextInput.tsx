import { createInputBaseStyles } from '@/ui-kit/styles/inputs'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useState } from 'react'
import { StyleSheet, TextInput } from 'react-native'

interface AppTextInputProps {
    value?: string
    placeholder?: string
    isDisabled?: boolean
    autoFocus?: boolean
    onChangeText?: (newValue: string) => void
    onFocus?: VoidFunction
    onBlur?: VoidFunction
}

export function AppTextInput({
    value,
    placeholder,
    isDisabled,
    autoFocus,
    onChangeText,
    onFocus,
    onBlur,
}: AppTextInputProps) {
    const styles = useStyles(stylesheet)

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
            style={[
                styles.textInput,
                isFocused && styles.textInputFocused,
                isDisabled && styles.textInputDisabled,
            ]}
            editable={!isDisabled}
            autoFocus={autoFocus}
            placeholder={placeholder}
            placeholderTextColor={styles.textInputPlaceholder.color}
            value={value}
            onChangeText={onChangeText}
            onFocus={onInputFocus}
            onBlur={onInputBlur}
        />
    )
}

const stylesheet = (parameters: StylesParameters) => {
    const {
        inputBox,
        inputBoxActive,
        inputBoxDisabled,
        inputText,
        inputPlaceholderText,
    } = createInputBaseStyles(parameters)

    return StyleSheet.create({
        textInput: {
            ...inputBox,
            ...inputText,

            outlineColor: 'transparent',
            outlineWidth: 0,
            outlineStyle: 'solid',
        },

        textInputFocused: inputBoxActive,

        textInputDisabled: inputBoxDisabled,

        textInputPlaceholder: inputPlaceholderText,
    })
}
