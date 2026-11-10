import { ReactNode, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, View } from 'react-native'
import { AppBottomSheet } from '@/ui-kit/AppBottomSheet'
import { AppText } from '@/ui-kit/AppText'
import { IconChevronDown } from '@/ui-kit/icons'
import { createInputBaseStyles } from '@/ui-kit/styles/inputs'
import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { AppSelectOption } from './AppSelectOption'

export interface AppSelectOptionItem {
    value: string
    label: string
}

interface AppSelectBaseProps {
    value: AppSelectOptionItem | null
    placeholder: string
    onValueChange: (newValue: AppSelectOptionItem) => void
}

type AppSelectProps = AppSelectBaseProps &
    (
        | { options: AppSelectOptionItem[]; children?: never }
        | {
              options?: never
              children: (
                  onOptionPress: (option: AppSelectOptionItem) => void,
              ) => ReactNode
          }
    )

export function AppSelect(props: AppSelectProps) {
    const { value, placeholder, onValueChange } = props

    const styles = useStyles(stylesheet)

    const { theme } = useAppTheme()

    const [isOpen, setIsOpen] = useState(false)

    function handleOptionPress(option: AppSelectOptionItem) {
        onValueChange(option)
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
                    {typeof props.children === 'function'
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
