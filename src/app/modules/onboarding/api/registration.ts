import { frontendApiV1Client } from '@/app/utils/api'

export function useRegistrationMutation() {
    const registrationMutation = frontendApiV1Client.useMutation(
        'post',
        '/frontend-api/v1/onboarding/registration/',
        {
            meta: { loggingBaseErrorMessage: 'Registration failed' },
        },
    )

    return registrationMutation
}
