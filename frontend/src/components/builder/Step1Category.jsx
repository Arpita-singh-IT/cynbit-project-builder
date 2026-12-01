import { CheckCircle2 } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../../constants/builderOptions';
import CategoryIcon from '../CategoryIcon';

export default function Step1Category({ value, error, onChange }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary mb-2">
          Step 01 · Architecture Domain
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
          What are we building together?
        </h2>
        <p className="text-sm text-on-surface-variant mt-1.5">
          Select the primary project category that best aligns with your product vision.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PROJECT_CATEGORIES.map((category) => {
          const selected = value === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onChange(category.id)}
              aria-pressed={selected}
              className={`group relative text-left p-5 rounded-3xl border transition-all duration-200 ${
                selected
                  ? 'bg-primary/5 border-primary ring-2 ring-primary/20 shadow-md -translate-y-0.5'
                  : 'bg-surface-low/70 border-outline-variant/30 hover:bg-surface-lowest hover:border-primary/40 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-4">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                    selected
                      ? 'bg-primary text-white'
                      : 'bg-surface-lowest text-primary border border-outline-variant/25 group-hover:bg-primary-fixed/40'
                  }`}
                >
                  <CategoryIcon name={category.icon} className="w-5 h-5" />
                </div>
                {selected && (
                  <CheckCircle2
                    className="w-5 h-5 text-primary shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="font-headline font-bold text-base text-on-surface mb-1">
                {category.title}
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {category.description}
              </p>
            </button>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="text-sm font-semibold text-error">
          {error}
        </p>
      )}
    </div>
  );
}
