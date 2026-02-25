import { AppText } from '@/components/ui/AppText'
import { AppTextInput } from '@/components/ui/AppTextInput'
import { StylesParameters, useStyles } from '@/lib/styles'
import { StaticScreenProps } from '@react-navigation/native'
import { useTranslation } from 'react-i18next'
import { StyleSheet, View } from 'react-native'

export type AddressSetupPageParams = {
    city: string
}

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    return (
        <View style={styles.mainTopContainer}>
            <AppText variant="headingLevel1">
                {translate('onboarding.addressSetupPage.heading')}
            </AppText>

            <View style={styles.formContainer}>
                <AppTextInput placeholder={translate('onboarding.addressSetupPage.searchInputPlaceholder')} />
            </View>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        mainTopContainer: {
            flex: 1,
            paddingInline: 28,
            paddingBlock: 32,
            display: 'flex',
            gap: 10,
        },

        heading: {
            fontSize: 34,
            lineHeight: 34,
            fontFamily: theme.fonts.primaryBold,
        },

        formContainer: {
            marginTop: 16,
        },

        nextButtonContainer: {
            marginTop: 'auto',
            marginInline: 12,
            marginBottom: 12,
        },
    })
