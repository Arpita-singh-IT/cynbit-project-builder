import { useState } from 'react';
import { Plus, X, Sparkles } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../../constants/builderOptions';

export default function Step2Requirements({ data, errors, onChange }) {
  const [featureInput, setFeatureInput] = useState('');

  const selectedCategoryObj = PROJECT_CATEGORIES.find(
    (c) => c.id === data.projectCategory
  );
  const suggestions = selectedCategoryObj?.suggestedFeatures || [];

  const addFeature = (rawFeature) => {
    const cleaned = rawFeature.trim();
    if (!cleaned) return;
    const alreadyExists = data.requiredFeatures.some(
      (f) => f.toLowerCase() === cleaned.toLowerCase()
    );
    if (alreadyExists) {
      setFeatureInput('');
      return;
    }
    onChange('requiredFeatures', [...data.requiredFeatures, cleaned]);
    setFeatureInput('');
  };

  const removeFeature = (featureToRemove) => {
    onChange(
      'requiredFeatures',
      data.requiredFeatures.filter((f) => f !== featureToRemove)
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addFeature(featureInput);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary mb-2">
          Step 02 · Functional Scope
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
          Define your project requirements
        </h2>
        <p className="text-sm text-on-surface-variant mt-1.5">
          Share the core objectives, problem statement, and key capabilities your{' '}
          <span className="font-semibold text-on-surface">
            {data.projectCategory || 'project'}
          </span>{' '}
          needs.
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="projectName" className="cynbit-label">
            Project Name *
          </label>
          <input
            id="projectName"
            type="text"
            value={data.projectName}
            onChange={(e) => onChange('projectName', e.target.value)}
            placeholder="e.g. OpsFlow AI Support Desk"
            className="cynbit-input"
          />
          {errors.projectName && (
            <p className="mt-1.5 text-xs font-semibold text-error">
              {errors.projectName}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div>
            <label htmlFor="projectDescription" className="cynbit-label">
              Project Description *
            </label>
            <textarea
              id="projectDescription"
              rows={4}
              value={data.projectDescription}
              onChange={(e) => onChange('projectDescription', e.target.value)}
              placeholder="Describe what the software should do, target users, and expected workflow..."
              className="cynbit-textarea"
            />
            {errors.projectDescription && (
              <p className="mt-1.5 text-xs font-semibold text-error">
                {errors.projectDescription}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="problemStatement" className="cynbit-label">
              Main Problem It Should Solve *
            </label>
            <textarea
              id="problemStatement"
              rows={4}
              value={data.problemStatement}
              onChange={(e) => onChange('problemStatement', e.target.value)}
              placeholder="What manual bottleneck, revenue leak, or operational challenge are you solving?"
              className="cynbit-textarea"
            />
            {errors.problemStatement && (
              <p className="mt-1.5 text-xs font-semibold text-error">
                {errors.problemStatement}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="featureInput" className="cynbit-label">
            Required Features *
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="featureInput"
              type="text"
              value={featureInput}
              onChange={(e) => setFeatureInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a feature (e.g. Role-based admin dashboard) and press Add"
              className="cynbit-input flex-1"
            />
            <button
              type="button"
              onClick={() => addFeature(featureInput)}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs font-extrabold uppercase tracking-[0.16em] px-6 py-3.5 rounded-full transition-all shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add Feature
            </button>
          </div>

          {suggestions.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-outline mr-1">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                Quick add:
              </span>
              {suggestions.map((item) => {
                const added = data.requiredFeatures.some(
                  (f) => f.toLowerCase() === item.toLowerCase()
                );
                return (
                  <button
                    key={item}
                    type="button"
                    disabled={added}
                    onClick={() => addFeature(item)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                      added
                        ? 'bg-primary-fixed/40 text-primary border-primary/20 cursor-default'
                        : 'bg-surface-low text-on-surface-variant border-outline-variant/40 hover:border-primary hover:text-primary'
                    }`}
                  >
                    {added ? `✓ ${item}` : `+ ${item}`}
                  </button>
                );
              })}
            </div>
          )}

          {data.requiredFeatures.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="Selected features">
              {data.requiredFeatures.map((feature) => (
                <li
                  key={feature}
                  className="inline-flex items-center gap-2 bg-primary/10 text-on-surface border border-primary/25 pl-4 pr-2.5 py-2 rounded-full text-xs font-bold"
                >
                  <span>{feature}</span>
                  <button
                    type="button"
                    onClick={() => removeFeature(feature)}
                    aria-label={`Remove ${feature}`}
                    className="p-1 rounded-full hover:bg-primary/15 text-on-surface-variant hover:text-error transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-xs text-outline">
              No features added yet. Add at least one feature above.
            </p>
          )}

          {errors.requiredFeatures && (
            <p className="mt-1.5 text-xs font-semibold text-error">
              {errors.requiredFeatures}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
