import { doc, setDoc, deleteDoc, collection, addDoc, getDocs, query, where } from 'firebase/firestore'
import { db } from '../lib/firebase.js'
import { ymd } from '../lib/streak.js'

export default function HabitList({ uid, habits, refresh }) {
    async function removeHabit(hid) {
        await deleteDoc(doc(db, 'users', uid, 'habits', hid))
        await refresh()
    }

    async function toggleToday(hid) {
        const today = ymd(new Date())
        const coll = collection(db, 'users', uid, 'habits', hid, 'checkins')
        const q = query(coll, where('date', '==', today))
        const snap = await getDocs(q)
        if (snap.empty) {
            await addDoc(coll, { date: today, done: true, ts: Date.now() })
        } else {
            for (const d of snap.docs) { await deleteDoc(d.ref) }
        }
        await refresh()
    }

    return (
        <div className="card">
            <h2 className="h">Habits</h2>
            <table className="table">
                <thead><tr><th>Name</th><th>Category</th><th>Streak</th><th>Today</th><th></th></tr></thead>
                <tbody>
                    {habits.map(h => (
                        <tr key={h.id}>
                            <td>{h.name}</td>
                            <td><span className="badge">{h.category}</span></td>
                            <td>
                                <span className="badge">🔥 {h.streak ?? 0} day{(h.streak ?? 0) === 1 ? '' : 's'}</span>
                            </td>
                            <td><button onClick={() => toggleToday(h.id)}>Mark / Unmark</button></td>
                            <td><button onClick={() => removeHabit(h.id)}>Remove</button></td>
                        </tr>
                    ))}
                    {habits.length === 0 && <tr><td className="small" colSpan="5">No habits yet — add one on the left.</td></tr>}
                </tbody>
            </table>
        </div>
    )
}