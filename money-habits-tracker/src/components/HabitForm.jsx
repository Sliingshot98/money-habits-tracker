import { useState } from 'react'

export default function HabitForm({ onAdd }) {
    const [name, setName] = useState('Track spending')
    const [category, setCategory] = useState('Spending')

    function add() { if (!name.trim()) return; onAdd({ name: name.trim(), category }) }

    return (
        <div className="card">
            <h2 className="h">Add Habit</h2>
            <div className="row"><label>Name</label><input value={name} onChange={e => setName(e.target.value)} /></div>
            <div className="row"><label>Category</label>
                <select value={category} onChange={e => setCategory(e.target.value)}>
                    <option>Giving</option>
                    <option>Saving</option>
                    <option>Spending</option>
                </select>
            </div>
            <div className="row"><button onClick={add}>Add</button></div>
        </div>
    )
}