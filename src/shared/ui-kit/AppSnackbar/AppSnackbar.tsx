import { Pressable, StyleSheet, View } from 'react-native'
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated'
import { StylesParameters, useStyles } from '@/shared/styles'
import { IconClose, IconComponent, IconShieldAlert } from '@/shared/ui-kit/icons'
import { AppText } from '@/shared/ui-kit/AppText'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

type AppSnackbarVariant = 'critical'

export interface AppSnackbarPayload {
    id: number
    text: string
    variant: AppSnackbarVariant
}

export interface AppSnackbarProps extends AppSnackbarPayload {
    onClose: VoidFunction
}

const ICON_BY_VARIANT = {
    critical: IconShieldAlert,
} satisfies Record<AppSnackbarVariant, IconComponent>

export function AppSnackbar({ variant, text, onClose }: AppSnackbarProps) {
    const styles = useStyles(stylesheet)

    const safeArea = useSafeAreaInsets()

    const SnackbarIcon = ICON_BY_VARIANT[variant]

    return (
        <Animated.View
            style={[styles['snackbar-container'], { bottom: safeArea.bottom + 16 }]}
            entering={FadeInDown.springify(100)}
            exiting={FadeOutDown.duration(100)}
        >
            <View style={[styles.snackbar, styles[`snackbar-${variant}`]]}>
                <View style={styles['snackbar-left-part']}>
                    <SnackbarIcon
                        style={[
                            styles['snackbar-icon'],
                            styles[`snackbar-base-element-${variant}`],
                        ]}
                    />

                    <AppText
                        style={[
                            styles['snackbar-text'],
                            styles[`snackbar-base-element-${variant}`],
                        ]}
                    >
                        {text}
                    </AppText>
                </View>

                <Pressable style={styles['snackbar-close-button']} onPress={onClose}>
                    <IconClose
                        style={[
                            styles['snackbar-close-icon'],
                            styles[`snackbar-base-element-${variant}`],
                        ]}
                    />
                </Pressable>
            </View>
        </Animated.View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        'snackbar-container': {
            position: 'absolute',
            left: 0,
            bottom: 16,
            width: '100%',
            paddingInline: 12,
            alignItems: 'center',
        },

        snackbar: {
            padding: 12,
            borderRadius: 12,
            flexDirection: 'row',
            gap: 8,
            minWidth: 300,
            flex: 1,
            alignItems: 'center',
            justifyContent: 'space-between',
        },

        'snackbar-left-part': {
            flexDirection: 'row',
            gap: 10,
            flex: 1,
            alignItems: 'center',
        },

        'snackbar-critical': {
            backgroundColor: theme.colors.criticalTint,
        },

        'snackbar-base-element-critical': {
            color: theme.colors.critical,
        },

        'snackbar-icon': {
            width: 20,
            height: 20,
            flexShrink: 0,
        },

        'snackbar-text': {
            fontFamily: theme.fonts.primaryRegular,
            fontSize: 14,
            flexShrink: 1,
        },

        'snackbar-close-button': {
            flexShrink: 0,
        },

        'snackbar-close-icon': {
            width: 20,
            height: 20,
        },
    })
