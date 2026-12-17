import { useState } from 'react'
import { formatNaira, isRecordedAmount, parseAmount } from '../lib/money.js'
import FormField from './FormField.jsx'

const FINAL_PAY_NOTE =
  'Final pay will be paid when salaries are paid, except where stated otherwise by Management.'

export default function FinalPayFields({ employee, onUpdate }) {
  const [amountText, setAmountText] = useState(
    isRecordedAmount(employee.finalPay) ? String(employee.finalPay) : '',
  )
  const [amountError, setAmountError] = useState(null)

  function handleAmountChange(event) {
    const { value, validity } = event.target
    setAmountText(value)
    // Browsers report unparseable number input (e.g. "1e") as an empty value plus badInput.
    const { value: amount, error } = validity?.badInput
      ? { value: null, error: 'Enter a valid amount.' }
      : parseAmount(value)
    setAmountError(error)
    // Only save valid or blank input; a typo keeps the last valid saved amount.
    if (!error) onUpdate(employee.id, { finalPay: amount })
  }

  function handleDateChange(event) {
    onUpdate(employee.id, { payDate: event.target.value || null })
  }

  const amountHint = isRecordedAmount(employee.finalPay)
    ? `Saved: ${formatNaira(employee.finalPay)}`
    : 'Leave blank if not yet known.'

  return (
    <div className="final-pay">
      <h4 className="section-title">Final pay</h4>
      <div className="final-pay-fields">
        <FormField
          id={`final-pay-${employee.id}`}
          label="Final Pay (NGN)"
          hint={amountHint}
          error={amountError}
        >
          {(props) => (
            <input
              {...props}
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              placeholder="e.g. 150000"
              value={amountText}
              onChange={handleAmountChange}
            />
          )}
        </FormField>
        <FormField
          id={`pay-date-${employee.id}`}
          label="Pay Date"
          hint="The date final pay was or will be made."
        >
          {(props) => (
            <input {...props} type="date" value={employee.payDate ?? ''} onChange={handleDateChange} />
          )}
        </FormField>
      </div>
      <p className="final-pay-note">{FINAL_PAY_NOTE}</p>
    </div>
  )
}
