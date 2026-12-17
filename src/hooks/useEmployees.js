import { useCallback, useEffect, useRef, useState } from 'react'
import { loadEmployees, saveEmployees } from '../lib/storage.js'
import { createDefaultClearances } from '../lib/status.js'

export function useEmployees() {
  const [employees, setEmployees] = useState(loadEmployees)
  // Only write to storage after a real change, never on the initial load.
  const hasChanged = useRef(false)

  useEffect(() => {
    if (hasChanged.current) saveEmployees(employees)
  }, [employees])

  const addEmployee = useCallback(({ name, department, exitType, lastWorkingDay }) => {
    const employee = {
      id: crypto.randomUUID(),
      name,
      department,
      exitType,
      lastWorkingDay,
      clearances: createDefaultClearances(),
      finalPay: null,
      payDate: null,
      createdAt: new Date().toISOString(),
    }
    hasChanged.current = true
    setEmployees((current) => [employee, ...current])
  }, [])

  const updateEmployee = useCallback((id, changes) => {
    hasChanged.current = true
    setEmployees((current) =>
      current.map((employee) => (employee.id === id ? { ...employee, ...changes } : employee)),
    )
  }, [])

  const deleteEmployee = useCallback((id) => {
    hasChanged.current = true
    setEmployees((current) => current.filter((employee) => employee.id !== id))
  }, [])

  return { employees, addEmployee, updateEmployee, deleteEmployee }
}
