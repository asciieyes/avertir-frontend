import { City } from '@/core/address'
import { apiQueryClient } from '@/app/utils/api'

export function useAddressesQuery(search_query: string, city: City) {
    const addressesQuery = apiQueryClient.useQuery(
        'get',
        '/frontend-api/v1/onboarding/addresses/',
        {
            params: {
                query: {
                    search_query,
                    city,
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
