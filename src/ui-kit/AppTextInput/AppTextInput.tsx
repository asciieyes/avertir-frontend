import { useEffect, useRef, useState } from 'react'
import { StyleSheet, TextInput, TextInputInstance } from 'react-native'

import { createInputBaseStyles } from '@/ui-kit/styles/inputs'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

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

    const inputRef = useRef<TextInputInstance>(null)
    useEffect(() => {
        if (autoFocus) {
            const timeout = setTimeout(() => inputRef.current?.focus(), 200)
            return () => clearTimeout(timeout)
        }
    }, [])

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
            ref={inputRef}
            style={[
                styles.textInput,
                isFocused && styles.textInputFocused,
                isDisabled && styles.textInputDisabled,
            ]}
            editable={!isDisabled}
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
