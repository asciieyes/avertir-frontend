import { City, frontendApiV1Client } from '@/shared/frontend-api-client/v1'

export function useAddressesQuery(search_query: string, city: City) {
    const addressesQuery = frontendApiV1Client.useQuery(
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
        { enabled: search_query.length > 2, retry: 2 },
    )

    return addressesQuery
}
