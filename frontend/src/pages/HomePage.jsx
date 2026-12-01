import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Code2,
  Cloud,
  Layers,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const PILLARS = [
  {
    icon: Bot,
    title: 'AI Automation',
    description:
      'Autonomous LLM agents, RAG workflows, and intelligent operational pipelines.',
  },
  {
    icon: Code2,
    title: 'Software Engineering',
    description:
      'Production-grade web apps, mobile platforms, and scalable custom software.',
  },
  {
    icon: Cloud,
    title: 'Cloud Systems',
    description:
      'Resilient AWS & Azure deployments built for 99.9% uptime and observability.',
  },
  {
    icon: Layers,
    title: 'Proprietary SaaS',
    description:
      'Inspired by Cynbit Studio, Revio, and TenantEase — engineered for scale.',
  },
];

const DISCOVERY_HIGHLIGHTS = [
  'Guided 6-step requirement scoping in under 3 minutes',
  'Dynamic feature builder & tech-stack preference capture',
  'Transparent INR budget brackets & realistic launch timelines',
  'Direct persistence into Cynbit’s engineering triage dashboard',
];

export default function HomePage() {
  return (
    <div className="space-y-20 py-10 sm:py-16">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-tertiary bg-tertiary-fixed px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              The Optimistic Architect · Smart Discovery
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-on-surface leading-[1.08]">
              Architecting the future with{' '}
              <span className="text-primary">structured project discovery.</span>
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
              Instead of guessing requirements in a generic contact box, define your
              product category, core features, preferred tech stack, and budget in
              minutes—giving Cynbit’s architects an actionable blueprint before day
              one.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                to="/build"
                className="inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-extrabold uppercase tracking-[0.18em] px-9 py-5 rounded-full shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                Build Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-surface-highest/70 hover:bg-surface-highest text-on-surface text-xs font-extrabold uppercase tracking-[0.18em] px-8 py-5 rounded-full border border-outline-variant/30 transition-all"
              >
                Standard Contact
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="cynbit-card p-7 sm:p-9 space-y-6 relative overflow-hidden">
              <div className="flex items-center justify-between gap-4">
                <div className="bg-surface-low rounded-2xl px-4 py-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-outline">
                    Response Sync
                  </p>
                  <p className="font-headline font-extrabold text-2xl text-on-surface mt-0.5">
                    24H
                  </p>
                </div>
                <div className="bg-secondary text-white rounded-2xl px-5 py-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-secondary-fixed">
                    Delivery Hub
                  </p>
                  <p className="font-headline font-extrabold text-lg mt-0.5">
                    Global / Jaipur
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-headline font-bold text-xl text-on-surface">
                  Why Smart Project Discovery?
                </h2>
                <p className="text-sm text-on-surface-variant mt-1">
                  Built to replace vague enquiry messages with clear technical scope.
                </p>
              </div>

              <ul className="space-y-3">
                {DISCOVERY_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-on-surface-variant font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex items-center justify-between text-xs font-bold text-outline border-t border-outline-variant/25">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary" />6 Guided Steps
                </span>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Foundational Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">
              Our Ecosystem
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-on-surface mt-1">
              Foundational pillars.
            </h2>
          </div>
          <Link
            to="/build"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-primary hover:underline"
          >
            Scope a project in any pillar <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="cynbit-card p-6 hover:shadow-lg transition-shadow space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-headline font-bold text-lg text-on-surface">
                  {pillar.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary text-white rounded-[2.5rem] p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary-fixed">
              Ready to build your digital future?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Turn your product idea into an engineering-ready specification.
            </h2>
            <p className="text-sm sm:text-base text-primary-fixed/90">
              Complete the Smart Project Discovery Builder in minutes and receive a
              tailored architecture roadmap from Cynbit Technologies.
            </p>
          </div>
          <Link
            to="/build"
            className="shrink-0 inline-flex items-center gap-2.5 bg-white text-primary hover:bg-primary-fixed text-xs font-extrabold uppercase tracking-[0.18em] px-8 py-4 rounded-full shadow-lg transition-all"
          >
            Build Your Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
