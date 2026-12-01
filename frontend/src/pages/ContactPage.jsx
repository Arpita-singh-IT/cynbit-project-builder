import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export default function ContactPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-10">
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary mb-2">
          Connect With Cynbit
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-on-surface">
          Start your next chapter.
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant mt-3 leading-relaxed">
          Have a software project in mind? Use our guided Smart Project Discovery
          Builder for faster estimation, or connect directly with our Jaipur studio.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Highlighted Upgrade Card */}
        <div className="lg:col-span-7 cynbit-card p-8 sm:p-10 space-y-6">
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-tertiary bg-tertiary-fixed px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Recommended Discovery Flow
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface">
            Interactive Project Requirement Builder
          </h2>

          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Instead of writing a long open-ended message, scope your category,
            features, preferred tech stack, budget, and timeline step by step.
            Your submission goes straight to our engineering triage board.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs font-semibold text-on-surface-variant">
            <div className="bg-surface-low rounded-2xl p-4">
              <p className="font-headline font-extrabold text-primary text-base">
                01–02
              </p>
              <p className="mt-1">Category &amp; Dynamic Feature Scope</p>
            </div>
            <div className="bg-surface-low rounded-2xl p-4">
              <p className="font-headline font-extrabold text-primary text-base">
                03–04
              </p>
              <p className="mt-1">Tech Stack, Budget &amp; Timeline</p>
            </div>
            <div className="bg-surface-low rounded-2xl p-4">
              <p className="font-headline font-extrabold text-primary text-base">
                05–06
              </p>
              <p className="mt-1">Contact Review &amp; Instant Filing</p>
            </div>
          </div>

          <div className="pt-2">
            <Link
              to="/build"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-extrabold uppercase tracking-[0.18em] px-9 py-4 rounded-full shadow-lg hover:-translate-y-0.5 transition-all"
            >
              Build Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Direct Contact Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container rounded-3xl p-6">
              <p className="font-headline font-extrabold text-3xl text-on-surface">
                24H
              </p>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-outline mt-1">
                Response Sync
              </p>
            </div>
            <div className="bg-secondary text-white rounded-3xl p-6">
              <p className="font-headline font-extrabold text-2xl">Global</p>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-secondary-fixed mt-1">
                Delivery Hub
              </p>
            </div>
          </div>

          <div className="cynbit-card p-7 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-surface-low flex items-center justify-center text-primary shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary">
                  Mail Us At
                </p>
                <p className="font-bold text-sm text-on-surface mt-0.5">
                  opportunities@cynbit.in
                </p>
                <p className="text-xs text-on-surface-variant">support@cynbit.in</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-surface-low flex items-center justify-center text-primary shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary">
                  Contact Us At
                </p>
                <p className="font-bold text-sm text-on-surface mt-0.5">
                  +91 89479 62667
                </p>
                <p className="text-xs text-on-surface-variant">+91 78912 09777</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-surface-low flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary">
                  Address
                </p>
                <p className="font-bold text-sm text-on-surface mt-0.5">
                  32/115 Pratap Nagar, Jaipur, RJ 302033
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
