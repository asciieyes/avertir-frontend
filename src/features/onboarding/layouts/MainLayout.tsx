import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient'
import { Image, StyleSheet, View } from 'react-native'
import { ReactNode } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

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
                    <View style={styles.wrapper}>
                        <BlurView style={styles.blurOverlay} intensity={12} />
                        <View style={styles.mainContentWrapper}>{children}</View>
                    </View>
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

        wrapper: {
            flex: 1,
            marginTop: 98,
            borderRadius: 25,
        },

        blurOverlay: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: 25,
            overflow: 'hidden',
        },

        mainContentWrapper: {
            flex: 1,
            borderColor: theme.colors.background,
            backgroundColor: theme.colors.backgroundGlassTintedOverlay,
            borderWidth: 1,
            borderRadius: 25,
        },
    })
