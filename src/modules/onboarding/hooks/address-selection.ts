import { AddressSearchResponseItem } from '@/lib/frontend-api-client/v1'
import { useState } from 'react'

// TODO: extract core logic
export function useAddressSelection(
    addresses: AddressSearchResponseItem[] | undefined,
) {
    const [selectedAddresses, setSelectedAddresses] = useState<
        AddressSearchResponseItem[]
    >([])
    function selectAddress(addressToSelect: AddressSearchResponseItem) {
        setSelectedAddresses([...selectedAddresses, addressToSelect])
    }
    function unselectedAddress(addressToUnselected: AddressSearchResponseItem) {
        setSelectedAddresses(
            selectedAddresses.filter(
                address => addressToUnselected.id !== address.id,
            ),
        )
    }

    const notSelectedFetchedAddresses = addresses?.filter(
        address =>
            !selectedAddresses.find(
                selectedAddress => selectedAddress.id === address.id,
            ),
    )

    return {
        selectedAddresses,
        selectAddress,
        unselectedAddress,
        notSelectedFetchedAddresses,
    }
}
