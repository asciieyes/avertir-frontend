import { apiQueryClient } from '@/core/api'

import { AddressSearchOptions } from '../types/address-search'

export function useAddressesQuery(
    search_query: string,
    options: AddressSearchOptions,
) {
    const addressesQuery = apiQueryClient.useQuery(
        'get',
        '/frontend-api/v1/addresses/',
        {
            params: {
                query: {
                    search_query,
                    city: options.city,
                    district: options.district,
                    neighborhood: options.neighborhood,
                },
            },
        },
        {
            enabled: search_query.length > 2,
            meta: { loggingBaseErrorMessage: 'Address search failed' },
        },
    )

    return addressesQuery
}
