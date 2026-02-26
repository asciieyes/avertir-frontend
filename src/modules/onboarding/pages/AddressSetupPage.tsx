import { AppText } from '@/components/ui/AppText'
import { AppTextInput } from '@/components/ui/AppTextInput'
import { useDebouncedValue } from '@/lib/debounce'
import { City, frontendApiV1Client } from '@/lib/frontend-api-client/v1'
import { StylesParameters, useStyles } from '@/lib/styles'
import { StaticScreenProps } from '@react-navigation/native'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { StyleSheet, View } from 'react-native'

export type AddressSetupPageParams = {
    city: City
}

export function AddressSetupPage({
    route,
}: StaticScreenProps<AddressSetupPageParams>) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const [addressSearchQuery, setAddressSearchQuery] = useState('')
    const debouncedAddressSearchQuery = useDebouncedValue(addressSearchQuery, 300)

    const addressesQuery = frontendApiV1Client.useQuery(
        'get',
        '/api/v1/onboarding/addresses/',
        {
            params: {
                query: { search_query: addressSearchQuery, city: route.params.city },
            },
        },
        { enabled: debouncedAddressSearchQuery.length > 2, retry: 2 },
    )

    return (
        <View style={styles.mainTopContainer}>
            <AppText variant="headingLevel1">
                {translate('onboarding.addressSetupPage.heading')}
            </AppText>

            <View style={styles.formContainer}>
                <AppTextInput
                    placeholder={translate(
                        'onboarding.addressSetupPage.searchInputPlaceholder',
                    )}
                    value={addressSearchQuery}
                    onChangeText={setAddressSearchQuery}
                />

                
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
