import { FrontendApiAddress } from '@/shared/frontend-api-client/v1'
import { useState } from 'react'

export function useAddressSelection(
    addresses: FrontendApiAddress[] | undefined,
) {
    const [selectedAddresses, setSelectedAddresses] = useState<
        FrontendApiAddress[]
    >([])
    function selectAddress(addressToSelect: FrontendApiAddress) {
        setSelectedAddresses([...selectedAddresses, addressToSelect])
    }
    function unselectedAddress(addressToUnselected: FrontendApiAddress) {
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
