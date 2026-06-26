import { Address } from '@/core/address'
import { useState } from 'react'

export function useAddressSelection(addresses: Address[] | undefined) {
    const [selectedAddresses, setSelectedAddresses] = useState<Address[]>(
        [],
    )
    function selectAddress(addressToSelect: Address) {
        setSelectedAddresses([...selectedAddresses, addressToSelect])
    }
    function unselectedAddress(addressToUnselected: Address) {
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
