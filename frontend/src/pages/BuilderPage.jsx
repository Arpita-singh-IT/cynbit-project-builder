import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import StepProgress from '../components/StepProgress';
import Step1Category from '../components/builder/Step1Category';
import Step2Requirements from '../components/builder/Step2Requirements';
import Step3TechStack from '../components/builder/Step3TechStack';
import Step4BudgetTimeline from '../components/builder/Step4BudgetTimeline';
import Step5Contact from '../components/builder/Step5Contact';
import Step6Summary from '../components/builder/Step6Summary';
import ConfirmationScreen from '../components/builder/ConfirmationScreen';
import { validateStep } from '../utils/builderValidation';
import { enquiryApi } from '../services/api';

const INITIAL_FORM_STATE = {
  projectCategory: '',
  projectName: '',
  projectDescription: '',
  problemStatement: '',
  requiredFeatures: [],
  frontendTechnologies: [],
  backendTechnologies: [],
  databasePreferences: [],
  recommendTechnologies: false,
  budget: '',
  timeline: '',
  clientName: '',
  email: '',
  phone: '',
  companyName: '',
};

export default function BuilderPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [maxReachedStep, setMaxReachedStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);
  const submittingRef = useRef(false);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleToggleTech = (groupKey, tech) => {
    setFormData((prev) => {
      const existing = prev[groupKey] || [];
      const updated = existing.includes(tech)
        ? existing.filter((item) => item !== tech)
        : [...existing, tech];
      return {
        ...prev,
        recommendTechnologies: false,
        [groupKey]: updated,
      };
    });
    if (errors.technologies) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.technologies;
        return next;
      });
    }
  };

  const handleToggleRecommend = () => {
    setFormData((prev) => {
      const nextRecommend = !prev.recommendTechnologies;
      return {
        ...prev,
        recommendTechnologies: nextRecommend,
        ...(nextRecommend
          ? {
              frontendTechnologies: [],
              backendTechnologies: [],
              databasePreferences: [],
            }
          : {}),
      };
    });
    if (errors.technologies) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.technologies;
        return next;
      });
    }
  };

  const goToNextStep = () => {
    const stepErrors = validateStep(currentStep, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    const nextStep = Math.min(6, currentStep + 1);
    setCurrentStep(nextStep);
    setMaxReachedStep((prev) => Math.max(prev, nextStep));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToPreviousStep = () => {
    setErrors({});
    setSubmitError('');
    setCurrentStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToStep = (stepNumber) => {
    setErrors({});
    setSubmitError('');
    setCurrentStep(stepNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (submittingRef.current || isSubmitting) return;

    // Re-validate all steps prior to submission
    for (let step = 1; step <= 5; step += 1) {
      const stepErrors = validateStep(step, formData);
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        setCurrentStep(step);
        return;
      }
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await enquiryApi.submit(formData);
      setSubmittedEnquiry(response.data);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(
        err.message || 'Something went wrong while submitting your enquiry.'
      );
      if (err.errors) {
        setErrors(err.errors);
      }
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setSubmitError('');
    setSubmittedEnquiry(null);
    setCurrentStep(1);
    setMaxReachedStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {submittedEnquiry ? (
        <ConfirmationScreen enquiry={submittedEnquiry} onReset={handleReset} />
      ) : (
        <>
          <div className="mb-8 max-w-2xl">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-tertiary bg-tertiary-fixed px-3.5 py-1.5 rounded-full mb-3">
              Smart Project Discovery
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface">
              Build Your Project Blueprint
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant mt-2">
              Walk through six guided steps to scope your architecture, features,
              tech stack, budget, and timeline before connecting with Cynbit.
            </p>
          </div>

          <StepProgress
            currentStep={currentStep}
            maxReachedStep={maxReachedStep}
            onStepSelect={handleJumpToStep}
          />

          <div className="cynbit-card p-6 sm:p-10">
            {currentStep === 1 && (
              <Step1Category
                value={formData.projectCategory}
                error={errors.projectCategory}
                onChange={(val) => handleFieldChange('projectCategory', val)}
              />
            )}

            {currentStep === 2 && (
              <Step2Requirements
                data={formData}
                errors={errors}
                onChange={handleFieldChange}
              />
            )}

            {currentStep === 3 && (
              <Step3TechStack
                data={formData}
                error={errors.technologies}
                onToggleTech={handleToggleTech}
                onToggleRecommend={handleToggleRecommend}
              />
            )}

            {currentStep === 4 && (
              <Step4BudgetTimeline
                data={formData}
                errors={errors}
                onChange={handleFieldChange}
              />
            )}

            {currentStep === 5 && (
              <Step5Contact
                data={formData}
                errors={errors}
                onChange={handleFieldChange}
              />
            )}

            {currentStep === 6 && (
              <Step6Summary
                data={formData}
                onEditStep={handleJumpToStep}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
                submitError={submitError}
              />
            )}

            <div className="mt-8 pt-6 border-t border-outline-variant/25 flex items-center justify-between gap-4">
              {currentStep > 1 ? (
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={goToPreviousStep}
                  className="inline-flex items-center gap-2 bg-surface-container hover:bg-surface-highest text-on-surface text-xs font-extrabold uppercase tracking-[0.16em] px-6 py-3.5 rounded-full transition-colors disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div />
              )}

              {currentStep < 6 && (
                <button
                  type="button"
                  onClick={goToNextStep}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-extrabold uppercase tracking-[0.16em] px-8 py-3.5 rounded-full shadow-md hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
