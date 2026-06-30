import { Middleware } from 'openapi-fetch'
import { secureAppStorage } from '@/app/utils/storage'

let sessionToken: string | undefined | null = undefined

export const authMiddleware: Middleware = {
    async onRequest({ request }) {
        if (!sessionToken) {
            sessionToken = await secureAppStorage.getItem('sessionToken') // TODO: migrate to access/refresh token flow
        }

        request.headers.set('Authorization', `Bearer ${sessionToken}`)

        return request
    },
}
