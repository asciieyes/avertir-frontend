import { useTranslation } from 'react-i18next'
import { Pressable, StyleSheet } from 'react-native'

import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { useAppTheme } from '@/ui-kit/theme'
import { AppText } from '@/ui-kit/AppText'
import { IconArrowLeft } from '@/ui-kit/icons'

export interface BackButtonProps {
    onPress: () => void
}

const HIT_SLOP = 12

export function BackButton({ onPress }: BackButtonProps) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()
    const [translate] = useTranslation()

    return (
        <Pressable style={styles.button} hitSlop={HIT_SLOP} onPress={onPress}>
            <IconArrowLeft color={theme.colors.textSecondary} />

            <AppText style={styles.text}>
                {translate('incidentDetails.header.back')}
            </AppText>
        </Pressable>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        button: {
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'flex-start',
            gap: 2,
        },

        text: {
            color: theme.colors.textSecondary,
        },
    })
