export default function Step5Contact({ data, errors, onChange }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary mb-2">
          Step 05 · Contact Details
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
          Where should we send your blueprint?
        </h2>
        <p className="text-sm text-on-surface-variant mt-1.5">
          Provide your contact information so a Cynbit solution architect can follow
          up within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="clientName" className="cynbit-label">
            Full Name *
          </label>
          <input
            id="clientName"
            type="text"
            autoComplete="name"
            value={data.clientName}
            onChange={(e) => onChange('clientName', e.target.value)}
            placeholder="e.g. Alex Rivera"
            className="cynbit-input"
          />
          {errors.clientName && (
            <p className="mt-1.5 text-xs font-semibold text-error">
              {errors.clientName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="cynbit-label">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={data.email}
            onChange={(e) => onChange('email', e.target.value)}
            placeholder="alex@company.com"
            className="cynbit-input"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-semibold text-error">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="cynbit-label">
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={data.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            placeholder="+91 98765 43210"
            className="cynbit-input"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-semibold text-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="cynbit-label">
            Company / Organization Name (Optional)
          </label>
          <input
            id="companyName"
            type="text"
            autoComplete="organization"
            value={data.companyName}
            onChange={(e) => onChange('companyName', e.target.value)}
            placeholder="Your Organization"
            className="cynbit-input"
          />
          {errors.companyName && (
            <p className="mt-1.5 text-xs font-semibold text-error">
              {errors.companyName}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
