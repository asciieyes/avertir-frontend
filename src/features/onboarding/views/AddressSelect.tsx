import { useState } from 'react'
import { ScrollView, StyleSheet, View } from 'react-native'
import { useTranslation } from 'react-i18next'

import { AppBottomSheet } from '@/ui-kit/AppBottomSheet'
import { AppSelectOption, AppSelectTrigger } from '@/ui-kit/AppSelect'
import { AppText } from '@/ui-kit/AppText'
import { AppTextInput } from '@/ui-kit/AppTextInput'
import { IconSearch } from '@/ui-kit/icons'
import { StylesParameters, useStyles } from '@/ui-kit/utils/styles'

import { Address } from '@/core/address'

import { useDebouncedValue } from '@/shared/utils/debounce'

import { useAddressesQuery } from '../api/addresses'
import { AddressListLoadingSkeleton } from '../components/AddressListLoadingSkeleton'
import { AddressSearchOptions } from '../types/address-search'

const SEARCH_DEBOUNCE_MILLISECONDS = 300

interface AddressSearchResultsProps {
    searchQuery: string
    searchOptions: AddressSearchOptions
    selectedAddressId: string | null
    onSelect: (address: Address) => void
}

function formatAddressLabel(address: Address) {
    return [address.street, address.addressNumber].filter(Boolean).join(' ')
}

function AddressSearchResults({
    searchQuery,
    searchOptions,
    selectedAddressId,
    onSelect,
}: AddressSearchResultsProps) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const addressesQuery = useAddressesQuery(searchQuery, searchOptions)

    if (addressesQuery.isLoading) {
        return <AddressListLoadingSkeleton />
    }

    if (addressesQuery.isError) {
        return (
            <AppText variant="body" style={styles.placeholder}>
                {translate('onboarding.addressSetupPage.addressSearchError')}
            </AppText>
        )
    }

    if (!addressesQuery.isSuccess) {
        return null
    }

    if (addressesQuery.data.addressSuggestions.length === 0) {
        return (
            <AppText variant="body" style={styles.placeholder}>
                {translate('onboarding.addressSetupPage.addressSearchEmpty')}
            </AppText>
        )
    }

    return addressesQuery.data.addressSuggestions.map(address => (
        <AppSelectOption
            key={address.id}
            label={formatAddressLabel(address)}
            isSelected={address.id === selectedAddressId}
            onPress={() => onSelect(address)}
        />
    ))
}

interface AddressSelectProps {
    value: Address | null
    placeholder: string
    searchOptions: AddressSearchOptions | null
    isDisabled?: boolean
    onValueChange: (address: Address) => void
}

export function AddressSelect({
    value,
    placeholder,
    searchOptions,
    isDisabled,
    onValueChange,
}: AddressSelectProps) {
    const styles = useStyles(stylesheet)

    const [translate] = useTranslation()

    const [isOpen, setIsOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const debouncedSearchQuery = useDebouncedValue(
        searchQuery,
        SEARCH_DEBOUNCE_MILLISECONDS,
    )

    function handleClose() {
        setIsOpen(false)
        setSearchQuery('')
    }

    function selectAddress(address: Address) {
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
                    {searchOptions && (
                        <AddressSearchResults
                            searchQuery={debouncedSearchQuery}
                            searchOptions={searchOptions}
                            selectedAddressId={value?.id ?? null}
                            onSelect={selectAddress}
                        />
                    )}
                </ScrollView>
            </AppBottomSheet>
        </>
    )
}

const stylesheet = ({ theme }: StylesParameters) =>
    StyleSheet.create({
        searchInputContainer: {
            marginTop: 11,
            marginBottom: 31,
        },

        placeholder: {
            color: theme.colors.textSecondary,
        },
    })
