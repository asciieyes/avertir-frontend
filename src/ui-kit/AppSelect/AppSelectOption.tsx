import Animated from 'react-native-reanimated'
import { Pressable, StyleSheet, View } from 'react-native'

import { AppText } from '@/ui-kit/AppText'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

export interface AppSelectOptionProps {
    label: string
    isSelected: boolean
    onPress: VoidFunction
}

export function AppSelectOption({
    label,
    isSelected,
    onPress,
}: AppSelectOptionProps) {
    const styles = useStyles(stylesheet)

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
        >
            {({ pressed }) => (
                <Animated.View
                    style={[
                        styles.row,
                        {
                            transitionProperty: 'transform',
                            transitionDuration: 180,
                        },
                        pressed && styles.rowPressed,
                    ]}
                >
                    <View style={[styles.radio, isSelected && styles.radioSelected]}>
                        {isSelected && <View style={styles.radioSelectedIndicator} />}
                    </View>

                    <AppText numberOfLines={1} style={styles.label}>
                        {label}
                    </AppText>
                </Animated.View>
            )}
        </Pressable>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        row: {
            height: 54,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 9,
            paddingInline: 16,
            paddingBlock: 8,
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.borderSubtle,
            transform: [{ scale: 1 }],
        },

        rowPressed: {
            transform: [{ scale: 1.05 }],
        },

        radio: {
            width: 18,
            height: 18,
            borderRadius: 100,
            borderWidth: 1,
            borderColor: theme.colors.borderSubtle,
            backgroundColor: theme.colors.background,
            justifyContent: 'center',
            alignItems: 'center',
        },

        radioSelectedIndicator: {
            width: 12,
            height: 12,
            borderRadius: 100,
            backgroundColor: theme.colors.backgroundContrast,
        },

        radioSelected: {
            borderColor: theme.colors.borderPrimary,
        },

        label: {
            flexShrink: 1,
        },
    })
