import { Pressable, StyleSheet, View } from 'react-native'
import { AppText } from '@/ui-kit/AppText'
import { IconChevronDown, IconComponent } from '@/ui-kit/icons'
import { createInputBaseStyles } from '@/ui-kit/styles/inputs'
import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

interface AppSelectTriggerProps {
    text: string | null
    placeholder: string
    icon?: IconComponent
    isActive?: boolean
    isDisabled?: boolean
    onPress: VoidFunction
}

export function AppSelectTrigger({
    text,
    placeholder,
    icon: Icon = IconChevronDown,
    isActive,
    isDisabled,
    onPress,
}: AppSelectTriggerProps) {
    const styles = useStyles(stylesheet)

    const { theme } = useAppTheme()

    return (
        <Pressable
            disabled={isDisabled}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={placeholder}
            accessibilityState={{ expanded: isActive, disabled: isDisabled }}
        >
            {({ pressed }) => (
                <View
                    style={[
                        styles.triggerBox,
                        (pressed || isActive) && styles.triggerBoxActive,
                        isDisabled && styles.triggerBoxDisabled,
                    ]}
                >
                    <AppText
                        numberOfLines={1}
                        style={[
                            styles.triggerText,
                            !text && styles.triggerPlaceholderText,
                        ]}
                    >
                        {text ?? placeholder}
                    </AppText>

                    <Icon color={theme.colors.textPrimary} />
                </View>
            )}
        </Pressable>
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
        triggerBox: {
            ...inputBox,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
        },

        triggerBoxActive: inputBoxActive,

        triggerBoxDisabled: inputBoxDisabled,

        triggerText: {
            ...inputText,
            flexShrink: 1,
        },

        triggerPlaceholderText: inputPlaceholderText,
    })
}
