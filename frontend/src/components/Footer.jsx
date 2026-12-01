import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import CynbitLogo from './CynbitLogo';

export default function Footer() {
  return (
    <footer className="bg-surface-lowest border-t border-outline-variant/25 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <CynbitLogo />
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Engineering scalable business platforms, digital infrastructure, and
              autonomous AI workflows from Jaipur for global visionaries.
            </p>
            <div className="space-y-2 pt-1 text-sm text-on-surface-variant">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="mailto:opportunities@cynbit.in"
                  className="hover:text-primary transition-colors"
                >
                  opportunities@cynbit.in
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+91 89479 62667</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-outline mb-4">
              Discovery Flow
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-on-surface-variant">
              <li>
                <Link to="/build" className="hover:text-primary transition-colors">
                  Build Your Project
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Quick Blueprint Enquiry
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-primary transition-colors">
                  Admin Operations Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-outline mb-4">
              Cynbit Ecosystem
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-on-surface-variant">
              <li>
                <a
                  href="https://www.cynbit.in/services"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  Custom IT Infrastructure <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.cynbit.in/products"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  Cynbit Studio, Revio & TenantEase{' '}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.cynbit.in/bitelevate"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  BitElevate Internship <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="bg-surface-low rounded-3xl p-6 space-y-3">
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary bg-primary-fixed px-3 py-1 rounded-full">
              Headquarters
            </span>
            <div className="flex items-start gap-2.5 text-sm text-on-surface">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <p className="font-medium leading-relaxed">
                32/115 Pratap Nagar, Jaipur, Rajasthan, 302033
              </p>
            </div>
            <p className="text-xs text-on-surface-variant">
              24H Response Sync for scoped project blueprints.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-outline-variant/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-outline">
          <p>© {new Date().getFullYear()} Cynbit Technologies. Engineered for Optimism.</p>
          <p>Smart Project Discovery &amp; Requirement Builder Prototype</p>
        </div>
      </div>
    </footer>
  );
}
