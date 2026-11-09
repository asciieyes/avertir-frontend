import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, View } from 'react-native'
import { AppBottomSheet } from '@/ui-kit/AppBottomSheet'
import { AppText } from '@/ui-kit/AppText'
import { IconChevronDown } from '@/ui-kit/icons'
import { createInputBaseStyles } from '@/ui-kit/styles/inputs'
import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { AppSelectOptionRow } from './AppSelectOptionRow'

export interface AppSelectOption {
    value: string
    label: string
}

interface AppSelectProps {
    options: AppSelectOption[]
    value: string | null
    placeholder: string
    onValueChange: (newValue: string) => void
}

export function AppSelect({
    options,
    value,
    placeholder,
    onValueChange,
}: AppSelectProps) {
    const styles = useStyles(stylesheet)

    const { theme } = useAppTheme()

    const [isOpen, setIsOpen] = useState(false)

    const selectedOption = options.find(option => option.value === value)

    function handleOptionPress(option: AppSelectOption) {
        onValueChange(option.value)
        setIsOpen(false)
    }

    return (
        <>
            <Pressable
                onPress={() => setIsOpen(true)}
                accessibilityRole="button"
                accessibilityLabel={placeholder}
                accessibilityState={{ expanded: isOpen }}
            >
                {({ pressed }) => (
                    <View
                        style={[
                            styles.selectBox,
                            (pressed || isOpen) && styles.selectBoxActive,
                        ]}
                    >
                        <AppText
                            numberOfLines={1}
                            style={[
                                styles.selectText,
                                !selectedOption && styles.selectPlaceholderText,
                            ]}
                        >
                            {selectedOption?.label ?? placeholder}
                        </AppText>

                        <IconChevronDown color={theme.colors.textPrimary} />
                    </View>
                )}
            </Pressable>

            <AppBottomSheet isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <ScrollView>
                    {options.map(option => (
                        <AppSelectOptionRow
                            key={option.value}
                            label={option.label}
                            isSelected={option.value === value}
                            onPress={() => handleOptionPress(option)}
                        />
                    ))}
                </ScrollView>
            </AppBottomSheet>
        </>
    )
}

const stylesheet = (parameters: StylesParameters) => {
    const { inputBox, inputBoxActive, inputText, inputPlaceholderText } =
        createInputBaseStyles(parameters)

    return StyleSheet.create({
        selectBox: {
            ...inputBox,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
        },

        selectBoxActive: inputBoxActive,

        selectText: {
            ...inputText,
            flexShrink: 1,
        },

        selectPlaceholderText: inputPlaceholderText,
    })
}
