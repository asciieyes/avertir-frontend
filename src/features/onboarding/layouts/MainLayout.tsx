import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'
import { Image, StyleSheet, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { ReactNode } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { OnboardingNotCompletedGuard } from '../guards/OnboardingNotCompletedGuard'

export function OnboardingMainLayout({ children }: { children: ReactNode }) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()

    return (
        <OnboardingNotCompletedGuard>
            <View style={styles.layoutContainer}>
                <Image
                    style={styles.bannerImage}
                    source={require('@assets/images/sky.jpg')}
                />

                <LinearGradient
                    style={styles.imageFadeOverlay}
                    colors={['transparent', theme.colors.background]}
                />

                <SafeAreaView style={styles.safeAreaView}>
                    <View style={styles.mainContentWrapper}>{children}</View>
                </SafeAreaView>
            </View>
        </OnboardingNotCompletedGuard>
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
            height: 350,
            width: '100%',
        },

        imageFadeOverlay: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            width: '100%',
            height: 350,
        },

        safeAreaView: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
        },

        mainContentWrapper: {
            position: 'relative',
            flex: 1,
            backgroundColor: theme.colors.backgroundGlass,
            borderColor: theme.colors.background,
            borderWidth: 1,
            marginTop: 90,
            borderRadius: 25,
        },
    })
