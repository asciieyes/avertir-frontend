import { dedupe } from './arrays'

describe('Shared / Utils / Arrays', () => {
    test('Must remove duplicates keeping the first occurrence order', () => {
        expect(dedupe(['West', 'Zuid', 'West', 'Noord', 'Zuid'])).toEqual([
            'West',
            'Zuid',
            'Noord',
        ])
    })

    test('Must return an empty array for an empty input', () => {
        expect(dedupe([])).toEqual([])
    })
})
