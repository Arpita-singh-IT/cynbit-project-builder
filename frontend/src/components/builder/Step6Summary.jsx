import {
  Pencil,
  Send,
  Loader2,
  AlertCircle,
  Compass,
} from 'lucide-react';

function SummarySection({ title, stepNumber, onEdit, children }) {
  return (
    <div className="bg-surface-low/80 border border-outline-variant/30 rounded-3xl p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-outline-variant/25">
        <h3 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary">
          {title}
        </h3>
        <button
          type="button"
          onClick={() => onEdit(stepNumber)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit
        </button>
      </div>
      {children}
    </div>
  );
}

export default function Step6Summary({
  data,
  onEditStep,
  onSubmit,
  isSubmitting,
  submitError,
}) {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary mb-2">
          Step 06 · Project Summary
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
          Review your project blueprint
        </h2>
        <p className="text-sm text-on-surface-variant mt-1.5">
          Double-check every detail below. You can jump back to any step before
          submitting your enquiry to Cynbit Technologies.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 bg-error/10 border border-error/30 text-error rounded-2xl p-4 text-sm font-semibold"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p>Submission failed</p>
            <p className="text-xs font-medium mt-0.5">{submitError}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <SummarySection
          title="01 & 02 · Category & Requirements"
          stepNumber={1}
          onEdit={onEditStep}
        >
          <div className="space-y-3 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                {data.projectCategory}
              </span>
              <span className="font-headline font-bold text-base text-on-surface">
                {data.projectName}
              </span>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                Description
              </p>
              <p className="text-on-surface-variant mt-0.5 whitespace-pre-line">
                {data.projectDescription}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                Problem Statement
              </p>
              <p className="text-on-surface-variant mt-0.5 whitespace-pre-line">
                {data.problemStatement}
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                  Required Features ({data.requiredFeatures.length})
                </p>
                <button
                  type="button"
                  onClick={() => onEditStep(2)}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Modify features
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {data.requiredFeatures.map((feature) => (
                  <span
                    key={feature}
                    className="bg-surface-lowest border border-outline-variant/40 text-on-surface text-xs font-semibold px-3 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SummarySection>

        <div className="space-y-5">
          <SummarySection
            title="03 · Technology Preferences"
            stepNumber={3}
            onEdit={onEditStep}
          >
            {data.recommendTechnologies ? (
              <div className="flex items-center gap-2.5 text-sm font-semibold text-primary bg-primary-fixed/40 px-4 py-3 rounded-2xl">
                <Compass className="w-4 h-4 shrink-0" />
                <span>Not sure – Cynbit will recommend the optimal stack</span>
              </div>
            ) : (
              <div className="space-y-2.5 text-sm">
                <div>
                  <span className="text-xs font-bold text-outline">Frontend: </span>
                  <span className="font-semibold text-on-surface">
                    {data.frontendTechnologies.length > 0
                      ? data.frontendTechnologies.join(', ')
                      : 'None specified'}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-outline">Backend: </span>
                  <span className="font-semibold text-on-surface">
                    {data.backendTechnologies.length > 0
                      ? data.backendTechnologies.join(', ')
                      : 'None specified'}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-outline">Database: </span>
                  <span className="font-semibold text-on-surface">
                    {data.databasePreferences.length > 0
                      ? data.databasePreferences.join(', ')
                      : 'None specified'}
                  </span>
                </div>
              </div>
            )}
          </SummarySection>

          <SummarySection
            title="04 · Budget & Timeline"
            stepNumber={4}
            onEdit={onEditStep}
          >
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                  Budget
                </p>
                <p className="font-headline font-bold text-on-surface mt-0.5">
                  {data.budget}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                  Timeline
                </p>
                <p className="font-headline font-bold text-on-surface mt-0.5">
                  {data.timeline}
                </p>
              </div>
            </div>
          </SummarySection>

          <SummarySection
            title="05 · Contact Information"
            stepNumber={5}
            onEdit={onEditStep}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                  Full Name
                </p>
                <p className="font-semibold text-on-surface">{data.clientName}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                  Email
                </p>
                <p className="font-semibold text-on-surface break-all">
                  {data.email}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                  Phone
                </p>
                <p className="font-semibold text-on-surface">{data.phone}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-outline">
                  Company
                </p>
                <p className="font-semibold text-on-surface">
                  {data.companyName || 'Not provided'}
                </p>
              </div>
            </div>
          </SummarySection>
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onSubmit}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-extrabold uppercase tracking-[0.18em] px-9 py-4 rounded-full shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting Blueprint...
            </>
          ) : (
            <>
              Submit Project Enquiry
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
