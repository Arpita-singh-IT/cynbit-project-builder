import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, RotateCcw, CalendarCheck } from 'lucide-react';

export default function ConfirmationScreen({ enquiry, onReset }) {
  return (
    <div className="cynbit-card p-8 sm:p-12 text-center max-w-3xl mx-auto">
      <div className="w-16 h-16 rounded-full bg-primary-fixed text-primary mx-auto flex items-center justify-center mb-6">
        <CheckCircle2 className="w-9 h-9" />
      </div>

      <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary bg-primary-fixed/50 px-4 py-1.5 rounded-full mb-4">
        Blueprint Received · Status: {enquiry.status}
      </span>

      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface">
        Thank you, {enquiry.clientName}.
      </h2>

      <p className="text-sm sm:text-base text-on-surface-variant max-w-xl mx-auto mt-3 leading-relaxed">
        Your project blueprint for{' '}
        <span className="font-bold text-on-surface">{enquiry.projectName}</span> has
        been saved to our discovery pipeline. Our engineering leads will review your
        requirements and reach out within 24 hours.
      </p>

      <div className="mt-8 bg-surface-low rounded-3xl p-6 text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-outline">
            Reference ID
          </p>
          <p className="font-mono text-xs sm:text-sm font-bold text-on-surface mt-1 break-all">
            {enquiry._id}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-outline">
            Category &amp; Scope
          </p>
          <p className="font-bold text-on-surface mt-1">
            {enquiry.projectCategory} · {enquiry.budget}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-outline">
            Target Timeline
          </p>
          <p className="font-semibold text-on-surface mt-1">{enquiry.timeline}</p>
        </div>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-outline">
            Confirmation Sent To
          </p>
          <p className="font-semibold text-on-surface mt-1 break-all">
            {enquiry.email}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-on-surface-variant">
        <CalendarCheck className="w-4 h-4 text-primary" />
        <span>24H Response Sync · 32/115 Pratap Nagar, Jaipur</span>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface-container hover:bg-surface-highest text-on-surface text-xs font-extrabold uppercase tracking-[0.16em] px-7 py-4 rounded-full transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Build Another Project
        </button>
        <Link
          to="/"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-extrabold uppercase tracking-[0.16em] px-8 py-4 rounded-full shadow-md transition-all"
        >
          Return to Cynbit Home
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
