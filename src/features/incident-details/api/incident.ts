import { apiQueryClient } from '@/core/api'

export function useIncidentQuery(incidentId: string) {
    return apiQueryClient.useQuery(
        'get',
        '/frontend-api/v1/incidents/{incident_id}',
        { params: { path: { incident_id: incidentId } } },
        { meta: { loggingBaseErrorMessage: 'Incident details loading failed' } },
    )
}
