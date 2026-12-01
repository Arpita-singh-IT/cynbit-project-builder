import { IndianRupee, Clock, CheckCircle2 } from 'lucide-react';
import { BUDGET_OPTIONS, TIMELINE_OPTIONS } from '../../constants/builderOptions';

export default function Step4BudgetTimeline({ data, errors, onChange }) {
  return (
    <div className="space-y-8">
      <div>
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary mb-2">
          Step 04 · Budget &amp; Timeline
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
          Investment &amp; delivery cadence
        </h2>
        <p className="text-sm text-on-surface-variant mt-1.5">
          Help us tailor the architecture, sprint size, and rollout plan to your
          budget and target launch window.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <IndianRupee className="w-4 h-4 text-primary" />
          <h3 className="cynbit-label mb-0">Estimated Budget *</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {BUDGET_OPTIONS.map((option) => {
            const active = data.budget === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onChange('budget', option.value)}
                aria-pressed={active}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 ${
                  active
                    ? 'bg-primary/5 border-primary ring-2 ring-primary/20 shadow-sm'
                    : 'bg-surface-low/80 border-outline-variant/30 hover:bg-surface-lowest hover:border-primary/40'
                }`}
              >
                <div>
                  <p className="font-headline font-bold text-sm text-on-surface">
                    {option.value}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {option.hint}
                  </p>
                </div>
                {active && (
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {errors.budget && (
          <p role="alert" className="text-xs font-semibold text-error">
            {errors.budget}
          </p>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          <h3 className="cynbit-label mb-0">Target Timeline *</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {TIMELINE_OPTIONS.map((option) => {
            const active = data.timeline === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onChange('timeline', option.value)}
                aria-pressed={active}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 ${
                  active
                    ? 'bg-primary/5 border-primary ring-2 ring-primary/20 shadow-sm'
                    : 'bg-surface-low/80 border-outline-variant/30 hover:bg-surface-lowest hover:border-primary/40'
                }`}
              >
                <div>
                  <p className="font-headline font-bold text-sm text-on-surface">
                    {option.value}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    {option.hint}
                  </p>
                </div>
                {active && (
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {errors.timeline && (
          <p role="alert" className="text-xs font-semibold text-error">
            {errors.timeline}
          </p>
        )}
      </div>
    </div>
  );
}
