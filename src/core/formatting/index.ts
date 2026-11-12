import { Address } from "@/core/address";

export function formatAddressLabel(address: Address) {
    return [address.street, address.addressNumber].filter(Boolean).join(' ')
}
