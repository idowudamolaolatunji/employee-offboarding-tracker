import { useState } from 'react'
import Dashboard from './components/Dashboard.jsx'
import EmployeeCard from './components/EmployeeCard.jsx'
import EmployeeForm from './components/EmployeeForm.jsx'
import Filters from './components/Filters.jsx'
import { useEmployees } from './hooks/useEmployees.js'
import { toLocalIsoDate } from './lib/dates.js'
import { DEFAULT_FILTERS, filterEmployees, getDepartments, matchesFilters } from './lib/summary.js'

export default function App() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useEmployees()
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  // Employees edited since the filters last changed stay visible, even if they no longer match.
  const [pinnedIds, setPinnedIds] = useState(() => new Set())
  const today = toLocalIsoDate()
  const visibleEmployees = filterEmployees(employees, filters, pinnedIds)

  function handleFiltersChange(nextFilters) {
    setFilters(nextFilters)
    setPinnedIds(new Set())
  }

  function handleUpdate(id, changes) {
    setPinnedIds((current) => (current.has(id) ? current : new Set(current).add(id)))
    updateEmployee(id, changes)
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Employee Offboarding Tracker</h1>
        <p>Track exit clearances and final pay for departing employees.</p>
      </header>

      <Dashboard employees={employees} today={today} />

      <EmployeeForm title="Add employee" submitLabel="Add employee" onSubmit={addEmployee} />

      <section className="employee-list" aria-labelledby="employees-heading">
        <h2 id="employees-heading">Employees</h2>
        {employees.length === 0 ? (
          <p className="empty-state">
            No employees are being offboarded yet. Add one using the form above to get started.
          </p>
        ) : (
          <>
            <Filters
              filters={filters}
              departments={getDepartments(employees)}
              onChange={handleFiltersChange}
            />
            <p className="result-count" aria-live="polite">
              Showing {visibleEmployees.length} of {employees.length}
            </p>
            {visibleEmployees.length === 0 ? (
              <p className="empty-state">
                No employees match your search and filters. Try clearing the search or choosing “All”.
              </p>
            ) : (
              visibleEmployees.map((employee) => (
                <EmployeeCard
                  key={employee.id}
                  employee={employee}
                  today={today}
                  isStale={!matchesFilters(employee, filters)}
                  onUpdate={handleUpdate}
                  onDelete={deleteEmployee}
                />
              ))
            )}
          </>
        )}
      </section>
    </main>
  )
}
