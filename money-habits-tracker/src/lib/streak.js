export function ymd(date) {
    const d = new Date(date)
    return d.toISOString().slice(0, 10) // YYYY-MM-DD
}

export function isConsecutiveDay(a, b) {
    const da = new Date(a), db = new Date(b)
    const diff = Math.round((ymd(db) === ymd(da) ? 0 : (db - da)) / 86400000)
    return diff === 1
}

export function calcStreak(dates) {
    // dates: array of YYYY-MM-DD strings (unique)
    if (!dates || dates.length === 0) return 0
    const sorted = [...dates].sort()
    let streak = 1
    for (let i = sorted.length - 2; i >= 0; i--) {
        const a = sorted[i]
        const b = sorted[i + 1]
        const da = new Date(a)
        const db = new Date(b)
        if (Math.round((db - da) / 86400000) === 1) streak++
        else streak = 1 // reset on gaps; we return longest streak below
    }
    // Return longest consecutive streak (simple approach)
    let best = 1, cur = 1
    for (let i = 1; i < sorted.length; i++) {
        const prev = new Date(sorted[i - 1])
        const now = new Date(sorted[i])
        if (Math.round((now - prev) / 86400000) === 1) { cur++; best = Math.max(best, cur) }
        else cur = 1
    }
    return Math.max(best, streak)
}