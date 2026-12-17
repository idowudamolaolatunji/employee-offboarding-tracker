import { formatNaira } from '../lib/money.js'
import { summarize } from '../lib/summary.js'

export default function Dashboard({ employees, today }) {
  const { totalExits, fullyCleared, overdue, totalFinalPay } = summarize(employees, today)

  const stats = [
    { label: 'Total exits', value: totalExits },
    { label: 'Fully cleared', value: fullyCleared },
    { label: 'Overdue', value: overdue, alert: overdue > 0 },
    { label: 'Total final pay', value: formatNaira(totalFinalPay) },
  ]

  return (
    <section className="dashboard" aria-label="Summary of all employees">
      {stats.map(({ label, value, alert }) => (
        <div key={label} className={`stat${alert ? ' stat-alert' : ''}`}>
          <span className="stat-label">{label}</span>
          <span className="stat-value">{value}</span>
        </div>
      ))}
    </section>
  )
}
