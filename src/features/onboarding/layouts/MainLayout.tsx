import { BlurView, BlurTargetView } from 'expo-blur'
import { LinearGradient } from 'expo-linear-gradient'
import { Image, Platform, StyleSheet, View } from 'react-native'
import { ReactNode, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import { applyWebOnlyStyles } from '@/shared/utils/styles'

import { useAppTheme } from '@/ui-kit/theme'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

import { OnboardingNotCompletedGuard } from '../guards/OnboardingNotCompletedGuard'

const BANNER_IMAGE_HEIGHT = 350
const SHEET_TOP_OFFSET = 98
const SHEET_FADE_HEIGHT = BANNER_IMAGE_HEIGHT - SHEET_TOP_OFFSET

function SheetContent({ children }: { children: ReactNode }) {
    const styles = useStyles(sheetContentStylesheet)
    const { theme } = useAppTheme()

    return (
        <>
            {/*
                Another fade overlay on TOP of the sheet to compensate for tinted blur background,
                otherwise it would show ugly greyish tone
            */}

            <View style={styles.sheetFadeOverlay} pointerEvents="none">
                <LinearGradient
                    style={styles.sheetFadeGradient}
                    colors={[
                        theme.colors.backgroundTransparent,
                        theme.colors.background,
                    ]}
                />
                <View style={styles.sheetSolidFill} />
            </View>

            {children}
        </>
    )
}

const sheetContentStylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        sheetFadeOverlay: {
            ...StyleSheet.absoluteFill,
            borderRadius: 25,
            overflow: 'hidden',
        },

        sheetFadeGradient: {
            height: SHEET_FADE_HEIGHT,
        },

        sheetSolidFill: {
            flex: 1,
            backgroundColor: theme.colors.background,
        },
    })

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
                    <View style={styles.mainContentSheet}>
                        <SheetContent>{children}</SheetContent>
                    </View>
                ) : (
                    <BlurView
                        intensity={10}
                        blurMethod="dimezisBlurViewSdk31Plus"
                        blurTarget={blurBackgroundRef}
                        style={styles.mainContentSheet}
                    >
                        <SheetContent>{children}</SheetContent>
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
            height: BANNER_IMAGE_HEIGHT,
            width: '100%',
        },

        imageFadeOverlay: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            width: '100%',
            height: BANNER_IMAGE_HEIGHT,
        },

        safeAreaView: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
        },

        mainContentSheet: {
            marginTop: SHEET_TOP_OFFSET,
            borderRadius: 25,
            flex: 1,
            borderColor: theme.colors.background,
            backgroundColor: theme.colors.backgroundGlass,
            borderWidth: 1,
            ...applyWebOnlyStyles({ backdropFilter: 'blur(3px)' }),
        },
    })
