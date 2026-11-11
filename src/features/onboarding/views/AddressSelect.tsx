import { useState } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppBottomSheet } from '@/ui-kit/AppBottomSheet'
import { AppSelectOption, AppSelectTrigger } from '@/ui-kit/AppSelect'
import { AppTextInput } from '@/ui-kit/AppTextInput'
import { IconSearch } from '@/ui-kit/icons'
import { useStyles } from '@/ui-kit/utils/styles'

import { Address, CITIES, COUNTRIES, DISTRICTS } from '@/core/address'

interface AddressSelectProps {
    value: Address | null
    placeholder: string
    isDisabled?: boolean
    onValueChange: (address: Address) => void
}

// TODO: replace with addresses fetched by the address search query
const MOCK_ADDRESSES: Address[] = [
    {
        id: 'mock-address-1',
        city: CITIES.BELGRADE,
        country: COUNTRIES.SERBIA,
        district: DISTRICTS.BELGRADE_RAKOVICA,
        neighborhood: 'Vidikovac',
        street: 'Borska',
        addressNumber: '8',
        postcode: null,
    },
    {
        id: 'mock-address-2',
        city: CITIES.BELGRADE,
        country: COUNTRIES.SERBIA,
        district: DISTRICTS.BELGRADE_RAKOVICA,
        neighborhood: 'Miljakovac',
        street: 'Vareška',
        addressNumber: '12',
        postcode: null,
    },
]

function formatAddressLabel(address: Address) {
    return [address.street, address.addressNumber].filter(Boolean).join(' ')
}

export function AddressSelect({
    value,
    placeholder,
    isDisabled,
    onValueChange,
}: AddressSelectProps) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const [isOpen, setIsOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')

    function handleClose() {
        setIsOpen(false)
        setSearchQuery('')
    }

    function handleAddressPress(address: Address) {
        onValueChange(address)
        handleClose()
    }

    return (
        <>
            <AppSelectTrigger
                text={value ? formatAddressLabel(value) : null}
                placeholder={placeholder}
                icon={IconSearch}
                isActive={isOpen}
                isDisabled={isDisabled}
                onPress={() => setIsOpen(true)}
            />

            <AppBottomSheet isOpen={isOpen} onClose={handleClose}>
                <View style={styles.searchInputContainer}>
                    <AppTextInput
                        autoFocus
                        placeholder={translate(
                            'onboarding.addressSetupPage.addressSearchInputPlaceholder',
                        )}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                <ScrollView keyboardShouldPersistTaps="handled">
                    {MOCK_ADDRESSES.map(address => (
                        <AppSelectOption
                            key={address.id}
                            label={formatAddressLabel(address)}
                            isSelected={address.id === value?.id}
                            onPress={() => handleAddressPress(address)}
                        />
                    ))}
                </ScrollView>
            </AppBottomSheet>
        </>
    )
}

const stylesheet = () =>
    StyleSheet.create({
        searchInputContainer: {
            marginTop: 11,
            marginBottom: 31,
        },
    })
