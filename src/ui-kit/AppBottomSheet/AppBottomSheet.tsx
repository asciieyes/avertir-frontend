import { ReactNode } from 'react'
import { Modal, Pressable, StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useAppTheme } from '@/ui-kit/theme'

interface AppBottomSheetProps {
    isOpen: boolean
    onClose: VoidFunction
    children: ReactNode
}

export function AppBottomSheet({ isOpen, onClose, children }: AppBottomSheetProps) {
    const {theme } = useAppTheme();
    const styles = useStyles(stylesheet)

    const insets = useSafeAreaInsets()

    return (
        <Modal
            transparent
            visible={isOpen}
            animationType="slide"
            onRequestClose={onClose}
            statusBarTranslucent
            navigationBarTranslucent
        >
            <View style={styles.modalContainer}>
                <Pressable
                    style={styles.backdrop}
                    onPress={onClose}
                    accessible={false}
                    importantForAccessibility="no"
                />

                <View style={[styles.sheet, { paddingBottom: insets.bottom }]}>
                    <View style={styles.grabber} />

                    <View style={styles.sheetContent}>{children}</View>
                </View>
            </View>
        </Modal>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        modalContainer: {
            flex: 1,
        },

        backdrop: {
            flex: 1,
        },

        sheet: {
            height: '88%',
            backgroundColor: theme.colors.backgroundSheet,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
        },

        grabber: {
            alignSelf: 'center',
            marginTop: 6,
            width: 66,
            height: 6,
            borderRadius: 3,
            backgroundColor: theme.colors.backgroudSecondary,
        },

        sheetContent: {
            flex: 1,
            paddingTop: 40,
            paddingInline: 31,
        },
    })
