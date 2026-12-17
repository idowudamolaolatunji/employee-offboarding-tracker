const STORAGE_KEY = 'offboarding.employees'
const BACKUP_KEY = 'offboarding.employees.backup'

function isEmployeeRecord(item) {
  return Boolean(item) && typeof item === 'object' && typeof item.id === 'string'
}

// Keep a copy of stored data we can't fully read, so a later save never destroys it.
function backUp(raw) {
  try {
    localStorage.setItem(BACKUP_KEY, raw)
  } catch {
    // Nothing more we can do if storage is unavailable.
  }
}

export function loadEmployees() {
  let raw
  try {
    raw = localStorage.getItem(STORAGE_KEY)
  } catch {
    return []
  }
  if (!raw) return []

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      backUp(raw)
      return []
    }
    const employees = parsed.filter(isEmployeeRecord)
    if (employees.length !== parsed.length) backUp(raw)
    return employees
  } catch {
    backUp(raw)
    return []
  }
}

export function saveEmployees(employees) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
  } catch {
    // Storage may be full or unavailable (e.g. private mode); keep the app usable in memory.
  }
}
