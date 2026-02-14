import { AppText } from '@/components/ui/AppText'
import { useAppTheme } from '@/modules/theme'
import { StylesParameters, useStyles } from '@/utils/styles'
import { BlurView } from 'expo-blur'
import { LinearGradient } from 'expo-linear-gradient'
import { useTranslation } from 'react-i18next'
import { Image, StyleSheet, Text, View } from 'react-native'

export function WelcomePage() {
    const { theme } = useAppTheme()

    const [translate] = useTranslation()

    const styles = useStyles(stylesheet)

    return (
        <View style={styles.layoutContainer}>
            <Image
                style={styles.bannerImage}
                source={require('../../../../../assets/images/sky.jpg')}
            />

            <LinearGradient
                style={styles.imageFadeOverlay}
                colors={['transparent', theme.colors.background]}
            />

            <BlurView style={styles.mainContentWrapper} intensity={25}>
                <AppText>
                    <Text style={styles.heading}>
                        {translate('welcomePage.welcomeHeading')}
                    </Text>
                </AppText>

                <AppText>{translate('welcomePage.selectLocationsText')}</AppText>
            </BlurView>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        layoutContainer: {
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: theme.colors.background,
        },

        bannerImage: {
            position: 'absolute',
            height: 250,
            width: '100%',
        },

        imageFadeOverlay: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            width: '100%',
            height: 250,
        },

        mainContentWrapper: {
            position: 'relative',
            flex: 1,
            backgroundColor: theme.colors.backgroundGlass,
            borderColor: theme.colors.background,
            borderWidth: 1,
            marginTop: 120,
            borderRadius: 25,
            paddingInline: 28,
            paddingBlock: 32,
            display: 'flex',
            gap: 10,
        },

        heading: {
            fontSize: 34,
            fontFamily: theme.fonts.primaryBold,
        },
    })
