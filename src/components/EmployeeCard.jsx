import { useState } from 'react'
import { formatDate } from '../lib/dates.js'
import { getStatus, isOverdue, STATUS } from '../lib/status.js'
import ClearanceChecklist from './ClearanceChecklist.jsx'
import DeleteConfirm from './DeleteConfirm.jsx'
import EmployeeForm from './EmployeeForm.jsx'
import FinalPayFields from './FinalPayFields.jsx'

const STATUS_CLASS = {
  [STATUS.NOT_STARTED]: 'badge-not-started',
  [STATUS.IN_PROGRESS]: 'badge-in-progress',
  [STATUS.READY_FOR_FINAL_PAY]: 'badge-ready',
  [STATUS.CLOSED]: 'badge-closed',
}

export default function EmployeeCard({ employee, today, isStale, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)
  const status = getStatus(employee)
  const overdue = isOverdue(employee, today)

  function handleToggle(key, value) {
    onUpdate(employee.id, { clearances: { ...employee.clearances, [key]: value } })
  }

  // The form only returns name, department, exit type and last working day,
  // so clearances and final pay are left untouched.
  function handleSaveDetails(details) {
    onUpdate(employee.id, details)
    setIsEditing(false)
  }

  return (
    <article className={`employee-card${isStale ? ' employee-card-stale' : ''}`}>
      {isStale && (
        <p className="stale-note">No longer matches filter — it will hide when you change the filters.</p>
      )}

      {isEditing ? (
        <EmployeeForm
          title={`Edit ${employee.name}`}
          submitLabel="Save changes"
          initialValues={employee}
          onSubmit={handleSaveDetails}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <header className="employee-card-header">
          <div>
            <h3>{employee.name}</h3>
            <p className="employee-meta">
              {employee.department} · {employee.exitType} · Last day {formatDate(employee.lastWorkingDay)}
            </p>
          </div>
          <div className="badges">
            <span className={`badge ${STATUS_CLASS[status]}`}>{status}</span>
            {overdue && <span className="badge badge-overdue">Overdue</span>}
          </div>
        </header>
      )}

      <ClearanceChecklist clearances={employee.clearances} onToggle={handleToggle} />
      <FinalPayFields employee={employee} onUpdate={onUpdate} />

      {isConfirmingDelete ? (
        <DeleteConfirm
          name={employee.name}
          onConfirm={() => onDelete(employee.id)}
          onCancel={() => setIsConfirmingDelete(false)}
        />
      ) : (
        !isEditing && (
          <div className="card-actions">
            <button type="button" className="button button-secondary" onClick={() => setIsEditing(true)}>
              Edit details
            </button>
            <button type="button" className="button button-danger-outline" onClick={() => setIsConfirmingDelete(true)}>
              Delete
            </button>
          </div>
        )
      )}
    </article>
  )
}
