export default function DeleteConfirm({ name, onConfirm, onCancel }) {
  return (
    <div className="delete-confirm" role="alertdialog" aria-label={`Delete ${name}?`}>
      <p>
        Delete <strong>{name}</strong>? This removes their checklist and final pay record and cannot be
        undone.
      </p>
      <div className="card-actions">
        <button type="button" className="button button-danger" onClick={onConfirm}>
          Yes, delete
        </button>
        <button type="button" className="button button-secondary" onClick={onCancel} autoFocus>
          Cancel
        </button>
      </div>
    </div>
  )
}
