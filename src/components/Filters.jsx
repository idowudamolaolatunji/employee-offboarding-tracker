import { STATUS } from '../lib/status.js'
import { ALL } from '../lib/summary.js'
import FormField from './FormField.jsx'

const STATUS_OPTIONS = [ALL, ...Object.values(STATUS)]

export default function Filters({ filters, departments, onChange }) {
  // Keep a selected department in the list even if no employee has it any more,
  // so the dropdown always shows what is actually being filtered.
  const departmentOptions =
    filters.department === ALL || departments.includes(filters.department)
      ? departments
      : [...departments, filters.department]

  function handleChange(event) {
    const { name, value } = event.target
    onChange({ ...filters, [name]: value })
  }

  return (
    <div className="filters">
      <FormField id="filter-search" label="Search" hint="Name or department." className="filter-search">
        {(props) => (
          <input
            {...props}
            name="search"
            type="search"
            autoComplete="off"
            placeholder="e.g. Ada or Finance"
            value={filters.search}
            onChange={handleChange}
          />
        )}
      </FormField>
      <FormField id="filter-status" label="Status">
        {(props) => (
          <select {...props} name="status" value={filters.status} onChange={handleChange}>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        )}
      </FormField>
      <FormField id="filter-department" label="Department">
        {(props) => (
          <select {...props} name="department" value={filters.department} onChange={handleChange}>
            {[ALL, ...departmentOptions].map((department) => (
              <option key={department} value={department}>{department}</option>
            ))}
          </select>
        )}
      </FormField>
    </div>
  )
}
