import { Check, Compass, Code2, Server, Database } from 'lucide-react';
import { TECHNOLOGY_GROUPS } from '../../constants/builderOptions';

const GROUP_ICONS = {
  frontend: Code2,
  backend: Server,
  database: Database,
};

export default function Step3TechStack({
  data,
  error,
  onToggleTech,
  onToggleRecommend,
}) {
  const isRecommended = data.recommendTechnologies;

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary mb-2">
          Step 03 · Technology Preferences
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
          Preferred technology stack
        </h2>
        <p className="text-sm text-on-surface-variant mt-1.5">
          Select one or more technologies across layers, or let Cynbit’s engineering
          team recommend the optimal stack.
        </p>
      </div>

      <button
        type="button"
        onClick={onToggleRecommend}
        aria-pressed={isRecommended}
        className={`w-full flex items-center justify-between gap-4 p-5 rounded-3xl border text-left transition-all ${
          isRecommended
            ? 'bg-primary text-white border-primary shadow-md'
            : 'bg-surface-low border-outline-variant/40 text-on-surface hover:border-primary/50'
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
              isRecommended
                ? 'bg-white/15 text-white'
                : 'bg-surface-lowest text-primary border border-outline-variant/25'
            }`}
          >
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <p className="font-headline font-bold text-base">
              Not sure – Recommend technologies
            </p>
            <p
              className={`text-xs mt-0.5 ${
                isRecommended ? 'text-primary-fixed' : 'text-on-surface-variant'
              }`}
            >
              Our solution architects will propose the best-fit stack for performance,
              cost, and maintainability.
            </p>
          </div>
        </div>

        <span
          className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
            isRecommended
              ? 'bg-white text-primary border-white'
              : 'border-outline-variant bg-surface-lowest'
          }`}
        >
          {isRecommended && <Check className="w-4 h-4 stroke-[3]" />}
        </span>
      </button>

      <div
        className={`grid grid-cols-1 md:grid-cols-3 gap-5 transition-opacity ${
          isRecommended ? 'opacity-50 pointer-events-none' : 'opacity-100'
        }`}
      >
        {Object.entries(TECHNOLOGY_GROUPS).map(([groupId, group]) => {
          const Icon = GROUP_ICONS[groupId];
          const selectedList = data[group.key] || [];

          return (
            <div
              key={groupId}
              className="bg-surface-low/80 border border-outline-variant/30 rounded-3xl p-5 space-y-4"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-surface-lowest border border-outline-variant/25 flex items-center justify-center text-primary">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-sm text-on-surface">
                    {group.label}
                  </h3>
                  <p className="text-[11px] text-outline">Select multiple</p>
                </div>
              </div>

              <div className="space-y-2.5">
                {group.options.map((tech) => {
                  const active = selectedList.includes(tech);
                  return (
                    <button
                      key={tech}
                      type="button"
                      disabled={isRecommended}
                      onClick={() => onToggleTech(group.key, tech)}
                      aria-pressed={active}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold border transition-all ${
                        active
                          ? 'bg-surface-lowest border-primary text-primary ring-2 ring-primary/15 shadow-sm'
                          : 'bg-surface-lowest/70 border-outline-variant/30 text-on-surface-variant hover:border-primary/40 hover:text-on-surface'
                      }`}
                    >
                      <span>{tech}</span>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                          active
                            ? 'bg-primary border-primary text-white'
                            : 'border-outline-variant/60'
                        }`}
                      >
                        {active && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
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
