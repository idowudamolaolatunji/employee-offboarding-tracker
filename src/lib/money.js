const nairaFormatter = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' })

export function formatNaira(amount) {
  return nairaFormatter.format(amount)
}

// A recorded amount is a real, non-negative number. null/undefined mean "not recorded".
export function isRecordedAmount(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

// Parse raw text from the amount input. Blank stays null so it can never become 0.
export function parseAmount(raw) {
  const text = String(raw ?? '').trim()
  if (text === '') return { value: null, error: null }
  const amount = Number(text)
  if (!Number.isFinite(amount)) return { value: null, error: 'Enter a valid amount.' }
  if (amount < 0) return { value: null, error: 'Amount cannot be negative.' }
  return { value: amount, error: null }
}
