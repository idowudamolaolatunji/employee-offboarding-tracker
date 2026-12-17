import { isIsoDate } from './dates.js'
import { isRecordedAmount } from './money.js'

export const CLEARANCES = [
  { key: 'handover', label: 'Handover' },
  { key: 'manager', label: 'Manager' },
  { key: 'it', label: 'IT' },
  { key: 'admin', label: 'Admin' },
  { key: 'finance', label: 'Finance' },
  { key: 'hr', label: 'HR' },
]

export const CLEARANCE_DONE = 'Done'
export const CLEARANCE_PENDING = 'Pending'

export const STATUS = {
  NOT_STARTED: 'Not Started',
  IN_PROGRESS: 'In Progress',
  READY_FOR_FINAL_PAY: 'Ready for Final Pay',
  CLOSED: 'Closed',
}

export function createDefaultClearances() {
  return Object.fromEntries(CLEARANCES.map(({ key }) => [key, CLEARANCE_PENDING]))
}

function hasFinalPay(employee) {
  const { finalPay, payDate } = employee
  const dateRecorded = typeof payDate === 'string' && payDate.trim() !== ''
  return isRecordedAmount(finalPay) && dateRecorded
}

export function getStatus(employee) {
  const clearances = employee?.clearances ?? {}
  const doneCount = CLEARANCES.filter(({ key }) => clearances[key] === CLEARANCE_DONE).length

  if (doneCount === 0) return STATUS.NOT_STARTED
  if (doneCount < CLEARANCES.length) return STATUS.IN_PROGRESS
  if (!hasFinalPay(employee)) return STATUS.READY_FOR_FINAL_PAY
  return STATUS.CLOSED
}

// Overdue: the last working day is before today (both YYYY-MM-DD, local time) and the case isn't Closed.
export function isOverdue(employee, today) {
  const lastDay = employee?.lastWorkingDay
  return isIsoDate(lastDay) && lastDay < today && getStatus(employee) !== STATUS.CLOSED
}
