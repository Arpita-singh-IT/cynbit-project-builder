import { AlertTriangle, Loader2 } from 'lucide-react';

export default function DeleteConfirmModal({
  enquiry,
  isDeleting,
  onCancel,
  onConfirm,
}) {
  if (!enquiry) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div className="bg-surface-lowest rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-outline-variant/30 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-error/10 text-error flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3
              id="delete-modal-title"
              className="font-headline font-bold text-lg text-on-surface"
            >
              Delete Project Enquiry?
            </h3>
            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
              This will permanently remove{' '}
              <span className="font-bold text-on-surface">
                {enquiry.projectName}
              </span>{' '}
              submitted by{' '}
              <span className="font-bold text-on-surface">
                {enquiry.clientName}
              </span>{' '}
              from the database.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            disabled={isDeleting}
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full bg-surface-container hover:bg-surface-highest text-xs font-bold text-on-surface transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={onConfirm}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-error hover:opacity-90 disabled:opacity-60 text-white text-xs font-extrabold uppercase tracking-wider transition-all"
          >
            {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
}
