import { mockTimezone } from './timezone'

describe('Testing / Timezone mock', () => {
    test('Must properly mock timezone', () => {
        mockTimezone('America/Sao_Paulo')

        expect(Intl.DateTimeFormat().resolvedOptions().timeZone).toBe(
            'America/Sao_Paulo',
        )
    })

    test('Must cleanup and fall back to UTC when the timezone is not mocked', () => {
        expect(Intl.DateTimeFormat().resolvedOptions().timeZone).toBe('UTC')
    })
})
