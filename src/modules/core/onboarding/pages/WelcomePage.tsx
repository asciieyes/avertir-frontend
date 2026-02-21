import { AppSearchInput } from '@/components/ui/AppSearchInput'
import { AppText } from '@/components/ui/AppText'
import { useAppTheme } from '@/modules/theme'
import { StylesParameters, useStyles } from '@/utils/styles'
import { BlurView } from 'expo-blur'
import { LinearGradient } from 'expo-linear-gradient'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Image, StyleSheet, Text, View } from 'react-native'

export function WelcomePage() {
    const { theme } = useAppTheme()
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const [searchQuery, setSearchQuery] = useState('')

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

                <View style={styles.locationSearchInputContainer}>
                    <AppSearchInput
                        value={searchQuery}
                        searchResults={[
                            {
                                label: 'Minsk, Komsomolskaya 5',
                                value: 'Minsk, Komsomolskaya 5',
                            },

                            {
                                label: 'Minsk, Komsomolskaya 123',
                                value: 'Minsk, Komsomolskaya 123',
                            },
                        ]}
                        onSearchQueryChange={setSearchQuery}
                        onSearchResultSelection={() => setSearchQuery('')}
                    />
                </View>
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
            marginTop: 114,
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

        locationSearchInputContainer: {
            marginTop: 14,
        }
    })
