import { Pressable, StyleSheet, View } from 'react-native'
import { AppText } from '@/ui-kit/AppText'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

interface AppSelectOptionRowProps {
    label: string
    isSelected: boolean
    onPress: VoidFunction
}

export function AppSelectOptionRow({
    label,
    isSelected,
    onPress,
}: AppSelectOptionRowProps) {
    const styles = useStyles(stylesheet)

    return (
        <Pressable
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
            onPress={onPress}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
        >
            <View style={styles.radio}>
                {isSelected && <View style={styles.radioSelectedIndicator} />}
            </View>

            <AppText numberOfLines={1} style={styles.label}>
                {label}
            </AppText>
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
        },

        rowPressed: {
            backgroundColor: theme.colors.backgroundTintedLight,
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
            width: 10,
            height: 10,
            borderRadius: 100,
            backgroundColor: theme.colors.backgroundContrast,
        },

        label: {
            flexShrink: 1,
        },
    })
