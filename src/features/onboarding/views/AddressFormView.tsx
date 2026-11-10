import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '@/ui-kit/AppButton'
import { AppSelect, AppSelectOptionItem } from '@/ui-kit/AppSelect'
import { AppTextInput } from '@/ui-kit/AppTextInput'
import { useStyles } from '@/ui-kit/utils/styles'

import {
    Address,
    City,
    CITY_COUNTRIES,
    District,
    useDistrictSelectOptions,
    useNeighborhoodSelectOptions,
} from '@/core/address'

interface AddressFormViewProps {
    city: City
    onAdd: (address: Address) => void
}

interface DraftAddressParameters {
    city: City
    district: District
    neighborhood: string | null
    street: string
}

function createDraftAddress({
    city,
    district,
    neighborhood,
    street,
}: DraftAddressParameters): Address {
    return {
        // TODO: temporary local id, replace with backend address id once address search is wired
        id: [city, district, neighborhood, street].join('|'),
        city,
        country: CITY_COUNTRIES[city],
        district,
        neighborhood,
        // TODO: street holds raw user input, replace with street/addressNumber from address search
        street,
        addressNumber: null,
        postcode: null,
    }
}

export function AddressFormView({ city, onAdd }: AddressFormViewProps) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const [district, setDistrict] = useState<AppSelectOptionItem<District> | null>(
        null,
    )
    const [neighborhood, setNeighborhood] = useState<AppSelectOptionItem | null>(null)
    const [street, setStreet] = useState('')

    const districtOptions = useDistrictSelectOptions(city)
    const neighborhoodOptions = useNeighborhoodSelectOptions(district?.value ?? null)

    const trimmedStreet = street.trim()

    function handleDistrictChange(newDistrict: AppSelectOptionItem<District>) {
        if (newDistrict.value !== district?.value) {
            setNeighborhood(null)
        }

        setDistrict(newDistrict)
    }

    function handleAdd() {
        if (!district || !trimmedStreet) {
            return
        }

        onAdd(
            createDraftAddress({
                city,
                district: district.value,
                neighborhood: neighborhood?.value ?? null,
                street: trimmedStreet,
            }),
        )

        setStreet('')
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
                            ? 'onboarding.addressSetupPage.streetPlaceholder'
                            : 'onboarding.addressSetupPage.streetPlaceholderDistrictRequired',
                    )}
                    value={street}
                    isDisabled={!district}
                    onChangeText={setStreet}
                />
            </View>

            <View style={styles.addButtonContainer}>
                <AppButton
                    variant="outlined"
                    size="small"
                    isDisabled={!district || !trimmedStreet}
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
