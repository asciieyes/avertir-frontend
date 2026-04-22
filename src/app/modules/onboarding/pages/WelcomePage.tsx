import { AppRadioButton, AppRadioButtonGroup } from '@/shared/ui-kit/AppRadioButton'
import { AppText } from '@/shared/ui-kit/AppText'
import { useStyles } from '@/shared/styles'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { StyleSheet, View } from 'react-native'
import { CITIES } from '@/app/modules/address'
import { AppButton } from '@/shared/ui-kit/AppButton'
import { PAGE_NAMES } from '@/app/utils/navigation'
import { useNavigation } from '@react-navigation/native'
import { NAVIGATOR_NAMES } from '@/app/utils/navigation/constants'
import { City } from '@/shared/frontend-api-client/v1'

export function WelcomePage() {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const { navigate } = useNavigation()

    const [city, setCity] = useState<string | null>(null)

    function handleNextStep() {
        if (!city) {
            return
        }

        navigate(NAVIGATOR_NAMES.ONBOARDING, {
            screen: PAGE_NAMES.ADDRESS_SETUP,
            params: { city: city as City },
        })
    }

    return (
        <>
            <View style={styles.mainTopContainer}>
                <AppText variant="headingLevel1">
                    {translate('onboarding.welcomePage.welcomeHeading')}
                </AppText>

                <AppText>
                    {translate('onboarding.welcomePage.selectCityText')}
                </AppText>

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
                <AppButton isDisabled={!city} onPress={handleNextStep}>
                    Next
                </AppButton>
            </View>
        </>
    )
}

const stylesheet = () =>
    StyleSheet.create({
        mainTopContainer: {
            flex: 1,
            paddingInline: 28,
            paddingBlock: 32,
            display: 'flex',
            gap: 10,
        },

        formContainer: {
            marginTop: 24,
        },

        nextButtonContainer: {
            marginTop: 'auto',
            marginInline: 12,
            marginBottom: 12,
        },
    })
