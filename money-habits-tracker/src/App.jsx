import { useEffect, useState } from 'react'
import AuthGate from './components/AuthGate.jsx'
import HabitForm from './components/HabitForm.jsx'
import HabitList from './components/HabitList.jsx'
import WeekChart from './components/WeekChart.jsx'
import { auth, db } from './lib/firebase.js'
import { useAuthState } from 'react-firebase-hooks/auth'
import { collection, addDoc, getDocs } from 'firebase/firestore'
import { ymd, calcStreak } from './lib/streak.js'

export default function App() {
  const [user] = useAuthState(auth)
  const [habits, setHabits] = useState([])
  const [weekly, setWeekly] = useState([])

  async function computeStreak(uid, hid) {
    // naive: read all checkins for the habit and compute longest streak
    const sub = collection(db, 'users', uid, 'habits', hid, 'checkins')
    const snap = await getDocs(sub)
    const dates = snap.docs.map(d => d.data().date)
    return calcStreak(dates)
  }

  async function refresh() {
    if (!user) return setHabits([])
    const coll = collection(db, 'users', user.uid, 'habits')
    const snap = await getDocs(coll)

    // Enrich each habit with its streak
    const rows = []
    for (const d of snap.docs) {
      const base = { id: d.id, ...d.data() }
      const streak = await computeStreak(user.uid, d.id)
      rows.push({ ...base, streak })
    }
    setHabits(rows)
  }

  useEffect(() => { refresh() }, [user])

  async function addHabit(h) {
    if (!user) return
    const coll = collection(db, 'users', user.uid, 'habits')
    await addDoc(coll, { name: h.name, category: h.category, createdAt: Date.now() })
    await refresh()
  }

  // Weekly summary across all habits (reads last 7 days)
  useEffect(() => {
    (async () => {
      if (!user) return setWeekly([])
      const today = new Date()
      const byDay = []
      for (let i = 6; i >= 0; i--) {
        const day = new Date(today); day.setDate(today.getDate() - i)
        const label = day.toLocaleDateString(undefined, { weekday: 'short' })
        let count = 0
        for (const h of habits) {
          const sub = collection(db, 'users', user.uid, 'habits', h.id, 'checkins')
          const snap = await getDocs(sub)
          count += snap.docs.filter(x => x.data().date === ymd(day)).length
        }
        byDay.push({ label, count })
      }
      setWeekly(byDay)
    })()
  }, [user, habits])

  return (
    <div className="container">
      <h1 style={{ marginBottom: 12 }}>Money Habits Tracker</h1>
      <AuthGate>
        <div className="grid">
          <div>
            <HabitForm onAdd={addHabit} />
          </div>
          <div>
            <HabitList uid={user?.uid} habits={habits} refresh={refresh} />
            <WeekChart weekly={weekly} />
          </div>
        </div>
      </AuthGate>
    </div>
  )
}