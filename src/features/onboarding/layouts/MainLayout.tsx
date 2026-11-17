import { BlurView, BlurTargetView } from 'expo-blur'
import { LinearGradient } from 'expo-linear-gradient'
import { Image, Platform, StyleSheet, View } from 'react-native'
import { ReactNode, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import { applyWebOnlyStyles } from '@/shared/utils/styles'

import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

import { OnboardingNotCompletedGuard } from '../guards/OnboardingNotCompletedGuard'

export function OnboardingMainLayout({ children }: { children: ReactNode }) {
    const styles = useStyles(stylesheet)
    const { theme } = useAppTheme()

    const blurBackgroundRef = useRef(null)

    return (
        <OnboardingNotCompletedGuard>
            <BlurTargetView ref={blurBackgroundRef} style={StyleSheet.absoluteFill}>
                <View style={styles.layoutContainer}>
                    <Image
                        style={styles.bannerImage}
                        source={require('@assets/images/sky.jpg')}
                    />

                    <LinearGradient
                        style={styles.imageFadeOverlay}
                        colors={[
                            theme.colors.backgroundTransparent,
                            theme.colors.background,
                        ]}
                    />
                </View>
            </BlurTargetView>

            <SafeAreaView style={styles.safeAreaView}>
                {Platform.OS === 'web' ? (
                    <View style={styles.mainContentSheet}>{children}</View>
                ) : (
                    <BlurView
                        intensity={12}
                        blurMethod="dimezisBlurViewSdk31Plus"
                        blurTarget={blurBackgroundRef}
                        style={styles.mainContentSheet}
                    >
                        {children}
                    </BlurView>
                )}
            </SafeAreaView>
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

        mainContentSheet: {
            marginTop: 98,
            borderRadius: 25,
            flex: 1,
            borderColor: theme.colors.background,
            backgroundColor: theme.colors.backgroundGlass,
            borderWidth: 1,
            ...applyWebOnlyStyles({ backdropFilter: 'blur(3px)' }),
        },
    })
