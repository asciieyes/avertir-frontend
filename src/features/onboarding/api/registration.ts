import { apiQueryClient } from '@/core/api'

export function useRegistrationMutation() {
    const registrationMutation = apiQueryClient.useMutation(
        'post',
        '/frontend-api/v1/onboarding/registration/',
        {
            meta: { loggingBaseErrorMessage: 'Registration failed' },
        },
    )

    return registrationMutation
}
