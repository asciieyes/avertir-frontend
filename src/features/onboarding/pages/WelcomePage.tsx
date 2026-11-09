import { useIsFocused, useNavigation } from '@react-navigation/native'
import Animated from 'react-native-reanimated'
import { useTranslation } from 'react-i18next'
import { StyleSheet, View } from 'react-native'

import { NAVIGATOR_NAMES, PAGE_NAMES } from '@/shared/page-names'

import { AppText } from '@/ui-kit/AppText'
import { useStyles } from '@/ui-kit/utils/styles'
import { AppButton } from '@/ui-kit/AppButton'

import { CITIES } from '@/core/address/types'

import { NotificationsMockupView } from '../views/NotificationsMockupView'

export function WelcomePage() {
    const navigation = useNavigation()
    const isFocused = useIsFocused()

    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    function handleNextStep() {
        navigation.navigate(NAVIGATOR_NAMES.ONBOARDING, {
            screen: PAGE_NAMES.ADDRESS_SETUP,
            params: { city: CITIES.BELGRADE }, // TODO: city selection
        })
    }

    return (
        <Animated.View
            style={{
                opacity: isFocused ? 1 : 0,
                flex: 1,
                transitionProperty: 'opacity',
                transitionDuration: 150,
            }}
        >
            <View style={styles.mainTopContainer}>
                <AppText variant="headingLevel1">
                    {translate('onboarding.welcomePage.heading')}
                </AppText>

                <AppText>{translate('onboarding.welcomePage.description')}</AppText>
            </View>

            <NotificationsMockupView />

            <View style={styles.nextButtonContainer}>
                <AppButton onPress={handleNextStep}>Next</AppButton>
            </View>
        </Animated.View>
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

        nextButtonContainer: {
            marginTop: 'auto',
            marginInline: 12,
            marginBottom: 12,
        },
    })
