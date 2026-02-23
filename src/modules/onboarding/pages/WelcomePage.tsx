import { AppRadioButton, AppRadioButtonGroup } from '@/components/ui/AppRadioButton'
import { AppText } from '@/components/ui/AppText'
import { useAppTheme } from '@/modules/theme'
import { StylesParameters, useStyles } from '@/lib/styles'
import { BlurView } from 'expo-blur'
import { LinearGradient } from 'expo-linear-gradient'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Image, StyleSheet, Text, View } from 'react-native'
import { CITIES } from '@/modules/address'
import { AppButton } from '@/components/ui/AppButton'
import { PAGE_NAMES } from '@/lib/navigation'
import { useNavigation } from '@react-navigation/native'

export function WelcomePage() {
    const { theme } = useAppTheme()
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const {navigate} = useNavigation()

    const [city, setCity] = useState<string | null>(null)

    function handleNextStep() {
        if (!city) {
            return
        }
        
        navigate(PAGE_NAMES.ADDRESS_SETUP, { city })
    }

    return (
        <View style={styles.layoutContainer}>
            <Image
                style={styles.bannerImage}
                source={require('@assets/images/sky.jpg')}
            />

            <LinearGradient
                style={styles.imageFadeOverlay}
                colors={['transparent', theme.colors.background]}
            />

            <BlurView style={styles.mainContentWrapper} intensity={25}>
                <View style={styles.mainTopContainer}>
                    <AppText>
                        <Text style={styles.heading}>
                            {translate('welcomePage.welcomeHeading')}
                        </Text>
                    </AppText>

                    <AppText>{translate('welcomePage.selectCityText')}</AppText>

                    <View style={styles.formContainer}>
                        <AppRadioButtonGroup
                            selectedValue={city}
                            onSelectedValueChange={setCity}
                        >
                            {Object.values(CITIES).map(cityName => (
                                <AppRadioButton value={cityName} key={cityName}>
                                    {translate(`cities.${cityName}`)}
                                </AppRadioButton>
                            ))}
                        </AppRadioButtonGroup>
                    </View>
                </View>

                <View style={styles.nextButtonContainer}>
                    <AppButton disabled={!city} onPress={handleNextStep}>
                        Next
                    </AppButton>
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
        },

        mainTopContainer: {
            paddingInline: 28,
            paddingBlock: 32,
            display: 'flex',
            gap: 10,
        },

        heading: {
            fontSize: 34,
            fontFamily: theme.fonts.primaryBold,
        },

        formContainer: {
            marginTop: 24,
        },

        nextButtonContainer: {
            marginTop: 'auto',
            marginInline: 6,
            marginBottom: 16,
        },
    })
