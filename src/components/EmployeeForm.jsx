import { useId, useState } from 'react'
import { isIsoDate } from '../lib/dates.js'
import { DEPARTMENTS, EXIT_TYPES } from '../lib/options.js'
import FormField from './FormField.jsx'

const EMPTY_FORM = { name: '', department: '', exitType: '', lastWorkingDay: '' }

function toFormValues(initialValues) {
  if (!initialValues) return EMPTY_FORM
  return Object.fromEntries(
    Object.keys(EMPTY_FORM).map((key) => [key, String(initialValues[key] ?? '')]),
  )
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter the employee’s name.'
  if (!values.department.trim()) errors.department = 'Please enter a department.'
  if (!EXIT_TYPES.includes(values.exitType)) errors.exitType = 'Please choose an exit type.'
  if (!isIsoDate(values.lastWorkingDay)) errors.lastWorkingDay = 'Please pick the last working day.'
  return errors
}

// Used both to add a new employee and (with initialValues + onCancel) to edit one.
export default function EmployeeForm({ title, submitLabel, initialValues, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(initialValues))
  const [errors, setErrors] = useState({})
  const idPrefix = useId()
  const fieldId = (name) => `${idPrefix}-${name}`

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSubmit({
      name: values.name.trim(),
      department: values.department.trim(),
      exitType: values.exitType,
      lastWorkingDay: values.lastWorkingDay,
    })
    if (!initialValues) setValues(EMPTY_FORM)
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit} noValidate>
      <h2>{title}</h2>

      <FormField id={fieldId('name')} label="Full name" error={errors.name}>
        {(props) => (
          <input {...props} name="name" type="text" autoComplete="off" value={values.name} onChange={handleChange} />
        )}
      </FormField>

      <FormField
        id={fieldId('department')}
        label="Department"
        hint="Pick from the list or type a new one."
        error={errors.department}
      >
        {(props) => (
          <>
            <input
              {...props}
              name="department"
              type="text"
              autoComplete="off"
              list={fieldId('department-options')}
              value={values.department}
              onChange={handleChange}
            />
            <datalist id={fieldId('department-options')}>
              {DEPARTMENTS.map((department) => (
                <option key={department} value={department} />
              ))}
            </datalist>
          </>
        )}
      </FormField>

      <FormField id={fieldId('exitType')} label="Exit type" error={errors.exitType}>
        {(props) => (
          <select {...props} name="exitType" value={values.exitType} onChange={handleChange}>
            <option value="">Select…</option>
            {EXIT_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        )}
      </FormField>

      <FormField
        id={fieldId('lastWorkingDay')}
        label="Last working day"
        hint="The employee’s final day at work."
        error={errors.lastWorkingDay}
      >
        {(props) => (
          <input {...props} name="lastWorkingDay" type="date" value={values.lastWorkingDay} onChange={handleChange} />
        )}
      </FormField>

      <div className="form-actions">
        <button type="submit" className="button button-primary">{submitLabel}</button>
        {onCancel && (
          <button type="button" className="button button-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
