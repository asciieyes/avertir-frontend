import { ReactNode, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, View } from 'react-native'
import { AppBottomSheet } from '@/ui-kit/AppBottomSheet'
import { AppText } from '@/ui-kit/AppText'
import { IconChevronDown } from '@/ui-kit/icons'
import { createInputBaseStyles } from '@/ui-kit/styles/inputs'
import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { AppSelectOption } from './AppSelectOption'

export interface AppSelectOptionItem<TValue extends string = string> {
    value: TValue
    label: string
}

interface AppSelectBaseProps<TValue extends string> {
    value: AppSelectOptionItem<TValue> | null
    placeholder: string
    isDisabled?: boolean
    onValueChange: (newValue: AppSelectOptionItem<TValue>) => void
}

interface AppSelectDataDrivenProps<
    TValue extends string,
> extends AppSelectBaseProps<TValue> {
    options: AppSelectOptionItem<TValue>[]
}

interface AppSelectChildrenDrivenProps<
    TValue extends string,
> extends AppSelectBaseProps<TValue> {
    children: (
        onOptionPress: (option: AppSelectOptionItem<TValue>) => void,
    ) => ReactNode
}

type AppSelectProps<TValue extends string> =
    | AppSelectDataDrivenProps<TValue>
    | AppSelectChildrenDrivenProps<TValue>

export function AppSelect<TValue extends string = string>(
    props: AppSelectProps<TValue>,
) {
    const { value, placeholder, isDisabled, onValueChange } = props

    const styles = useStyles(stylesheet)

    const { theme } = useAppTheme()

    const [isOpen, setIsOpen] = useState(false)

    function handleOptionPress(option: AppSelectOptionItem<TValue>) {
        onValueChange(option)
        setIsOpen(false)
    }

    return (
        <>
            <Pressable
                disabled={isDisabled}
                onPress={() => setIsOpen(true)}
                accessibilityRole="button"
                accessibilityLabel={placeholder}
                accessibilityState={{ expanded: isOpen, disabled: isDisabled }}
            >
                {({ pressed }) => (
                    <View
                        style={[
                            styles.selectBox,
                            (pressed || isOpen) && styles.selectBoxActive,
                            isDisabled && styles.selectBoxDisabled,
                        ]}
                    >
                        <AppText
                            numberOfLines={1}
                            style={[
                                styles.selectText,
                                !value && styles.selectPlaceholderText,
                            ]}
                        >
                            {value?.label ?? placeholder}
                        </AppText>

                        <IconChevronDown color={theme.colors.textPrimary} />
                    </View>
                )}
            </Pressable>

            <AppBottomSheet isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <ScrollView>
                    {'children' in props
                        ? props.children(handleOptionPress)
                        : props.options.map(option => (
                              <AppSelectOption
                                  key={option.value}
                                  label={option.label}
                                  isSelected={option.value === value?.value}
                                  onPress={() => handleOptionPress(option)}
                              />
                          ))}
                </ScrollView>
            </AppBottomSheet>
        </>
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
        selectBox: {
            ...inputBox,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
        },

        selectBoxActive: inputBoxActive,

        selectBoxDisabled: inputBoxDisabled,

        selectText: {
            ...inputText,
            flexShrink: 1,
        },

        selectPlaceholderText: inputPlaceholderText,
    })
}
