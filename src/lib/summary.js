import { isRecordedAmount } from './money.js'
import { getStatus, isOverdue, STATUS } from './status.js'

export const ALL = 'All'

export const DEFAULT_FILTERS = { search: '', status: ALL, department: ALL }

const FULLY_CLEARED = new Set([STATUS.READY_FOR_FINAL_PAY, STATUS.CLOSED])

export function summarize(employees, today) {
  let fullyCleared = 0
  let overdue = 0
  let totalFinalPay = 0
  for (const employee of employees) {
    if (FULLY_CLEARED.has(getStatus(employee))) fullyCleared += 1
    if (isOverdue(employee, today)) overdue += 1
    if (isRecordedAmount(employee.finalPay)) totalFinalPay += employee.finalPay
  }
  return { totalExits: employees.length, fullyCleared, overdue, totalFinalPay }
}

function normalise(text) {
  return typeof text === 'string' ? text.trim().toLowerCase() : ''
}

export function getDepartments(employees) {
  const names = employees
    .map((employee) => (typeof employee.department === 'string' ? employee.department.trim() : ''))
    .filter(Boolean)
  return [...new Set(names)].sort((a, b) => a.localeCompare(b))
}

export function matchesSearch(employee, search) {
  const query = normalise(search)
  if (!query) return true
  return normalise(employee.name).includes(query) || normalise(employee.department).includes(query)
}

export function matchesFilters(employee, { search = '', status = ALL, department = ALL } = {}) {
  return (
    matchesSearch(employee, search) &&
    (status === ALL || getStatus(employee) === status) &&
    (department === ALL || employee.department?.trim() === department)
  )
}

// Employees matching the filters, plus any pinned ids (recently edited) so cards don't vanish mid-edit.
export function filterEmployees(employees, filters, pinnedIds = new Set()) {
  return employees.filter(
    (employee) => pinnedIds.has(employee.id) || matchesFilters(employee, filters),
  )
}
