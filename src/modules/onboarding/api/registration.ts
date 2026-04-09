import { frontendApiV1Client } from '@/lib/frontend-api-client/v1'

export function useRegistrationMutation() {
    const registrationMutation = frontendApiV1Client.useMutation(
        'post',
        '/frontend-api/v1/onboarding/registration/',
    )

    return registrationMutation
}
