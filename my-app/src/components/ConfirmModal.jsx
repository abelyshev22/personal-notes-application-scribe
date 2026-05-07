// ConfirmModal.jsx — a styled confirmation dialog to replace window.confirm()
export default function ConfirmModal({
  message,
  onConfirm,
  onCancel,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  confirmClassName = 'btn-danger',
  showCancel = true,
}) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <p className="modal-message">{message}</p>
        <div className="modal-actions">
          <button className={`btn ${confirmClassName}`} onClick={onConfirm}>{confirmLabel}</button>
          {showCancel && (
            <button className="btn btn-secondary" onClick={onCancel}>{cancelLabel}</button>
          )}
        </div>
      </div>
    </div>
  )
}