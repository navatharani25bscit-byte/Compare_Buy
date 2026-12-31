import { useEffect } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

export default function ConfirmDialog({
  open,
  title = 'Confirm Delete',
  message = 'Are you sure you want to delete this record? This action cannot be undone.',
  confirmLabel = 'Delete Record',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCancel?.();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
      onClick={onCancel}
    >
      <div className="modal-panel confirm-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="confirm-icon-wrap">
              <AlertTriangle size={20} />
            </div>
            <h2 id="confirm-dialog-title" className="page-title" style={{ fontSize: '1.2rem' }}>
              {title}
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close confirmation dialog"
            onClick={onCancel}
          >
            <X size={18} />
          </button>
        </div>

        <p id="confirm-dialog-desc" className="card-muted" style={{ lineHeight: 1.6, marginBottom: 20 }}>
          {message}
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" className="btn btn-danger-solid btn-sm" onClick={onConfirm}>
            <Trash2 size={15} />
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
