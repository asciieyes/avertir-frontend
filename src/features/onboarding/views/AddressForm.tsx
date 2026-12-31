import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppButton } from '@/ui-kit/AppButton'
import { AppText } from '@/ui-kit/AppText'
import { AppSelect, AppSelectOptionItem } from '@/ui-kit/AppSelect'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

import { Address, City, District } from '@/core/address'

import { useDistrictSelectOptions } from '../hooks/district-select-options'
import { useNeighborhoodSelectOptions } from '../hooks/neighborhood-select-options'
import { AddressSelect } from './AddressSelect'

interface AddressFormViewProps {
    city: City
    isAddDisabled: boolean
    onAdd: (address: Address) => void
}

export function AddressFormView({
    city,
    isAddDisabled,
    onAdd,
}: AddressFormViewProps) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const [district, setDistrict] = useState<AppSelectOptionItem<District> | null>(
        null,
    )
    const [neighborhood, setNeighborhood] = useState<AppSelectOptionItem | null>(null)
    const [selectedAddress, setSelectedAddress] = useState<Address | null>(null)

    const districtOptions = useDistrictSelectOptions(city)
    const neighborhoodOptions = useNeighborhoodSelectOptions(district?.value ?? null)

    function handleDistrictChange(newDistrict: AppSelectOptionItem<District>) {
        if (newDistrict.value !== district?.value) {
            setNeighborhood(null)
            setSelectedAddress(null)
        }

        setDistrict(newDistrict)
    }

    function handleAdd() {
        if (!selectedAddress) {
            return
        }

        onAdd(selectedAddress)

        setSelectedAddress(null)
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
                    beforeOptions={
                        <AppText style={styles.neighborhoodFieldDescription}>
                            {translate(
                                'onboarding.addressSetupPage.neighborhoodFieldDescription',
                            )}
                        </AppText>
                    }
                    isDisabled={neighborhoodOptions.length === 0}
                    onValueChange={setNeighborhood}
                />

                <AddressSelect
                    placeholder={translate(
                        district
                            ? 'onboarding.addressSetupPage.addressSelectPlaceholder'
                            : 'onboarding.addressSetupPage.addressSelectPlaceholderDistrictRequired',
                    )}
                    value={selectedAddress}
                    searchOptions={
                        district
                            ? {
                                  city,
                                  district: district.value,
                                  neighborhood: neighborhood?.value ?? null,
                              }
                            : null
                    }
                    isDisabled={!district}
                    onValueChange={setSelectedAddress}
                />
            </View>

            <View style={styles.addButtonContainer}>
                <AppButton
                    variant="outlined"
                    size="small"
                    isDisabled={!selectedAddress || isAddDisabled}
                    onPress={handleAdd}
                >
                    {translate('onboarding.addressSetupPage.addButton')}
                </AppButton>
            </View>
        </View>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        fields: {
            gap: 22,
        },

        addButtonContainer: {
            marginTop: 28,
        },

        neighborhoodFieldDescription: {
            color: theme.colors.textSecondary,
            textAlign: 'center',
            marginBottom: 6,
        },
    })
