import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '@/ui-kit/AppButton'
import { AppSelect, AppSelectOptionItem } from '@/ui-kit/AppSelect'
import { AppTextInput } from '@/ui-kit/AppTextInput'
import { useStyles } from '@/ui-kit/utils/styles'

import { Address, City, CITY_COUNTRIES, District } from '@/core/address'

import { useDistrictSelectOptions } from '../hooks/district-select-options'
import { useNeighborhoodSelectOptions } from '../hooks/neighborhood-select-options'

interface AddressFormViewProps {
    city: City
    onAdd: (address: Address) => void
}

export function AddressFormView({ city, onAdd }: AddressFormViewProps) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const [district, setDistrict] = useState<AppSelectOptionItem<District> | null>(
        null,
    )
    const [neighborhood, setNeighborhood] = useState<AppSelectOptionItem | null>(null)
    const [addressSearchQuery, setAddressSearchQuery] = useState('')

    const districtOptions = useDistrictSelectOptions(city)
    const neighborhoodOptions = useNeighborhoodSelectOptions(district?.value ?? null)

    function handleDistrictChange(newDistrict: AppSelectOptionItem<District>) {
        if (newDistrict.value !== district?.value) {
            setNeighborhood(null)
        }

        setDistrict(newDistrict)
    }

    function handleAdd() {
        if (!district) {
            return
        }

        onAdd({
            // TODO: temporary local id, replace with backend address id once address search is wired
            id: [city, district, neighborhood, addressSearchQuery].join('|'),
            city,
            country: CITY_COUNTRIES[city],
            district: district.value,
            neighborhood: neighborhood?.value,
            // TODO: street holds raw user input, replace with street/addressNumber from address search
            street: addressSearchQuery,
            addressNumber: null,
            postcode: null,
        })

        setAddressSearchQuery('')
    }

    return (
        <View>
            <View style={styles.fields}>
                <AppSelect
                    placeholder={translate(
                        'onboarding.addressSetupPage.districtPlaceholder',
                    )}
                    options={districtOptions}
                    value={district}
                    onValueChange={handleDistrictChange}
                />

                <AppSelect
                    placeholder={translate(
                        'onboarding.addressSetupPage.neighborhoodPlaceholder',
                    )}
                    options={neighborhoodOptions}
                    value={neighborhood}
                    isDisabled={neighborhoodOptions.length === 0}
                    onValueChange={setNeighborhood}
                />

                <AppTextInput
                    placeholder={translate(
                        district
                            ? 'onboarding.addressSetupPage.addressSearchPlaceholder'
                            : 'onboarding.addressSetupPage.addressSearchPlaceholderDistrictRequired',
                    )}
                    value={addressSearchQuery}
                    isDisabled={!district}
                    onChangeText={setAddressSearchQuery}
                />
            </View>

            <View style={styles.addButtonContainer}>
                <AppButton
                    variant="outlined"
                    size="small"
                    isDisabled={!district || !addressSearchQuery.trim()}
                    onPress={handleAdd}
                >
                    {translate('onboarding.addressSetupPage.addButton')}
                </AppButton>
            </View>
        </View>
    )
}

const stylesheet = () =>
    StyleSheet.create({
        fields: {
            gap: 28,
        },

        addButtonContainer: {
            marginTop: 25,
        },
    })
