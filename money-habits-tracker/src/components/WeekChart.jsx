import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend)

export default function WeekChart({ weekly }) {
    const labels = weekly.map(w => w.label)
    const counts = weekly.map(w => w.count)
    const data = { labels, datasets: [{ label: 'Completions', data: counts, borderWidth: 2, pointRadius: 4, tension: 0.2 }] }
    const options = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { y: { beginAtZero: true } } }
    return <div className="card"><h2 className="h">Weekly Completions</h2><div style={{ height: 300 }}><Line data={data} options={options} /></div></div>
}