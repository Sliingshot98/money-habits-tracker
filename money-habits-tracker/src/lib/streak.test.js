import { describe, it, expect } from 'vitest'
import { calcStreak } from './streak.js'

describe('streak', () => {
    it('handles empty', () => { expect(calcStreak([])).toBe(0) })
    it('counts consecutive days', () => {
        const s = calcStreak(['2025-01-01', '2025-01-02', '2025-01-03'])
        expect(s).toBe(3)
    })
    it('resets on gaps', () => {
        const s = calcStreak(['2025-01-01', '2025-01-03', '2025-01-04'])
        expect(s).toBe(2)
    })
})