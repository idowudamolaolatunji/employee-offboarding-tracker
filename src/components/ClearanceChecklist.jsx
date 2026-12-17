import { CLEARANCES, CLEARANCE_DONE, CLEARANCE_PENDING } from '../lib/status.js'

export default function ClearanceChecklist({ clearances = {}, onToggle }) {
  return (
    <div className="clearances">
      <h4 className="section-title">Clearances</h4>
      <p className="field-hint">Tap a clearance to switch it between Pending and Done.</p>
      <ul className="checklist">
        {CLEARANCES.map(({ key, label }) => {
          const isDone = clearances[key] === CLEARANCE_DONE
          return (
            <li key={key}>
              <button
                type="button"
                className={`toggle ${isDone ? 'toggle-done' : 'toggle-pending'}`}
                aria-pressed={isDone}
                onClick={() => onToggle(key, isDone ? CLEARANCE_PENDING : CLEARANCE_DONE)}
              >
                <span className="toggle-label">{label}</span>
                <span className="toggle-state">{isDone ? `✓ ${CLEARANCE_DONE}` : CLEARANCE_PENDING}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
