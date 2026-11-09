import { Pressable, StyleSheet, View } from 'react-native'
import { AppText } from '@/ui-kit/AppText'
import { IconChevronDown } from '@/ui-kit/icons'
import { createInputBaseStyles } from '@/ui-kit/styles/inputs'
import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

interface AppSelectProps {
    value?: string
    placeholder: string
}

export function AppSelect({ value, placeholder }: AppSelectProps) {
    const styles = useStyles(stylesheet)

    const { theme } = useAppTheme()

    return (
        <Pressable accessibilityRole="button" accessibilityLabel={placeholder}>
            {({ pressed }) => (
                <View style={[styles.selectBox, pressed && styles.selectBoxActive]}>
                    <AppText
                        numberOfLines={1}
                        style={[
                            styles.selectText,
                            !value && styles.selectPlaceholderText,
                        ]}
                    >
                        {value || placeholder}
                    </AppText>

                    <IconChevronDown color={theme.colors.textPrimary} />
                </View>
            )}
        </Pressable>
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
