import { Check } from 'lucide-react';
import { BUILDER_STEPS } from '../constants/builderOptions';

export default function StepProgress({ currentStep, maxReachedStep, onStepSelect }) {
  const progressPercent = Math.round(
    ((currentStep - 1) / (BUILDER_STEPS.length - 1)) * 100
  );

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between text-xs font-bold text-on-surface-variant mb-3">
        <span className="uppercase tracking-[0.18em] text-primary">
          Step {currentStep} of {BUILDER_STEPS.length} —{' '}
          {BUILDER_STEPS[currentStep - 1]?.title}
        </span>
        <span>{progressPercent}% scoped</span>
      </div>

      <div
        className="h-2 w-full bg-surface-container rounded-full overflow-hidden mb-5"
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={BUILDER_STEPS.length}
      >
        <div
          className="h-full bg-primary rounded-full transition-all duration-300"
          style={{ width: `${Math.max(8, progressPercent)}%` }}
        />
      </div>

      <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {BUILDER_STEPS.map((step) => {
          const isActive = step.number === currentStep;
          const isCompleted = step.number < currentStep;
          const isReachable = step.number <= maxReachedStep;

          return (
            <li key={step.number}>
              <button
                type="button"
                disabled={!isReachable}
                onClick={() => isReachable && onStepSelect(step.number)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-2xl text-left border transition-all ${
                  isActive
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : isCompleted
                    ? 'bg-primary-fixed/40 text-on-primary-fixed border-primary/25 hover:bg-primary-fixed/70'
                    : isReachable
                    ? 'bg-surface-lowest text-on-surface-variant border-outline-variant/40 hover:border-primary/40'
                    : 'bg-surface-low text-outline border-transparent opacity-70 cursor-not-allowed'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-extrabold shrink-0 ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : isCompleted
                      ? 'bg-primary text-white'
                      : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : step.number}
                </span>
                <span className="text-xs font-bold truncate">{step.shortTitle}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
