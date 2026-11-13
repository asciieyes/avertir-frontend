import { Image, StyleSheet, View } from 'react-native'
import { AppText } from '@/ui-kit/AppText'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

interface NotificationMockupItemProps {
    title: string
    description: string
    timestamp: string
}

export function NotificationMockupItem({
    title,
    description,
    timestamp,
}: NotificationMockupItemProps) {
    const styles = useStyles(stylesheet)

    return (
        <View style={styles.container}>
            <Image
                style={styles.icon}
                source={require('@assets/images/notification-mock-icon.png')}
            />

            <View style={styles.content}>
                <View style={styles.headline}>
                    <AppText
                        style={styles.title}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                    >
                        {title}
                    </AppText>

                    <AppText style={styles.timestamp}>{timestamp}</AppText>
                </View>

                <AppText style={styles.description} numberOfLines={1}>
                    {description}
                </AppText>
            </View>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        container: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 9,
            paddingBlock: 12,
            paddingInline: 12,
            borderRadius: 22,
            backgroundColor: theme.colors.backgroundTintedLight,
        },

        icon: {
            width: 38,
            height: 38,
            borderRadius: 12,
        },

        content: {
            flex: 1,
            gap: 4,
        },

        headline: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
        },

        title: {
            flexShrink: 1,
            fontFamily: theme.fonts.primaryBold,
            fontSize: 16,
            lineHeight: 18,
        },

        timestamp: {
            fontSize: 12,
            lineHeight: 18,
            opacity: 0.5,
        },

        description: {
            color: theme.colors.textSecondary,
        },
    })
