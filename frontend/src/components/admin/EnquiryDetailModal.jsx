import { X, Compass, Trash2, Loader2 } from 'lucide-react';
import {
  ENQUIRY_STATUSES,
  STATUS_BADGE_STYLES,
} from '../../constants/builderOptions';

export default function EnquiryDetailModal({
  enquiry,
  onClose,
  onStatusChange,
  onDeleteRequest,
  isUpdating,
}) {
  if (!enquiry) return null;

  const formattedDate = new Date(enquiry.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-detail-title"
    >
      <div className="bg-surface-lowest rounded-[2rem] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-outline-variant/30">
        <div className="sticky top-0 bg-surface-lowest/95 backdrop-blur-md px-6 sm:px-8 py-5 border-b border-outline-variant/25 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] bg-surface-container text-on-surface-variant px-3 py-1 rounded-full">
                {enquiry.projectCategory}
              </span>
              <span
                className={`text-[10px] font-extrabold uppercase tracking-[0.16em] px-3 py-1 rounded-full border ${
                  STATUS_BADGE_STYLES[enquiry.status] || ''
                }`}
              >
                {enquiry.status}
              </span>
            </div>
            <h2
              id="enquiry-detail-title"
              className="text-xl sm:text-2xl font-extrabold text-on-surface"
            >
              {enquiry.projectName}
            </h2>
            <p className="text-xs text-outline mt-0.5">
              ID: <span className="font-mono">{enquiry._id}</span> · Submitted{' '}
              {formattedDate}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="p-2 rounded-full bg-surface-low hover:bg-surface-container text-on-surface-variant transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-low rounded-3xl p-5">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-outline">
                Client
              </p>
              <p className="font-bold text-on-surface mt-0.5">{enquiry.clientName}</p>
              <p className="text-xs text-on-surface-variant">
                {enquiry.companyName || 'Individual / Not provided'}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-outline">
                Contact
              </p>
              <p className="font-semibold text-on-surface mt-0.5 break-all">
                {enquiry.email}
              </p>
              <p className="text-xs text-on-surface-variant">{enquiry.phone}</p>
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-outline">
                Budget
              </p>
              <p className="font-bold text-primary mt-0.5">{enquiry.budget}</p>
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-outline">
                Timeline
              </p>
              <p className="font-bold text-on-surface mt-0.5">{enquiry.timeline}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="cynbit-label mb-1">Project Description</h3>
              <p className="text-on-surface-variant whitespace-pre-line leading-relaxed">
                {enquiry.projectDescription}
              </p>
            </div>

            <div>
              <h3 className="cynbit-label mb-1">Problem Statement</h3>
              <p className="text-on-surface-variant whitespace-pre-line leading-relaxed">
                {enquiry.problemStatement}
              </p>
            </div>

            <div>
              <h3 className="cynbit-label mb-2">
                Required Features ({enquiry.requiredFeatures?.length || 0})
              </h3>
              <div className="flex flex-wrap gap-2">
                {(enquiry.requiredFeatures || []).map((feature) => (
                  <span
                    key={feature}
                    className="bg-surface-low border border-outline-variant/40 text-on-surface text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="cynbit-label mb-2">Technology Preferences</h3>
              {enquiry.recommendTechnologies ? (
                <div className="inline-flex items-center gap-2 bg-primary-fixed/40 text-on-primary-fixed px-4 py-2 rounded-2xl text-xs font-bold">
                  <Compass className="w-4 h-4 text-primary" />
                  Not sure – Requested Cynbit architecture recommendation
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-surface-low rounded-2xl p-3.5">
                    <p className="font-bold text-outline uppercase tracking-wider text-[10px]">
                      Frontend
                    </p>
                    <p className="font-semibold text-on-surface mt-1">
                      {enquiry.frontendTechnologies?.length
                        ? enquiry.frontendTechnologies.join(', ')
                        : '—'}
                    </p>
                  </div>
                  <div className="bg-surface-low rounded-2xl p-3.5">
                    <p className="font-bold text-outline uppercase tracking-wider text-[10px]">
                      Backend
                    </p>
                    <p className="font-semibold text-on-surface mt-1">
                      {enquiry.backendTechnologies?.length
                        ? enquiry.backendTechnologies.join(', ')
                        : '—'}
                    </p>
                  </div>
                  <div className="bg-surface-low rounded-2xl p-3.5">
                    <p className="font-bold text-outline uppercase tracking-wider text-[10px]">
                      Database
                    </p>
                    <p className="font-semibold text-on-surface mt-1">
                      {enquiry.databasePreferences?.length
                        ? enquiry.databasePreferences.join(', ')
                        : '—'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-5 border-t border-outline-variant/25 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <label
                htmlFor="modal-status-select"
                className="text-xs font-extrabold uppercase tracking-wider text-on-surface-variant"
              >
                Status:
              </label>
              <select
                id="modal-status-select"
                value={enquiry.status}
                disabled={isUpdating}
                onChange={(e) => onStatusChange(enquiry._id, e.target.value)}
                className="bg-surface-low border border-outline-variant/40 rounded-full px-4 py-2 text-xs font-bold text-on-surface focus:outline-none focus:border-primary"
              >
                {ENQUIRY_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {isUpdating && (
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
              )}
            </div>

            <button
              type="button"
              onClick={() => onDeleteRequest(enquiry)}
              className="inline-flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-wider text-error bg-error/10 hover:bg-error/20 px-5 py-2.5 rounded-full transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete Enquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
