import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import CynbitLogo from './CynbitLogo';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-[11px] font-extrabold uppercase tracking-[0.2em] transition-colors py-1 border-b-2 ${
      isActive
        ? 'text-primary border-primary'
        : 'text-on-surface-variant border-transparent hover:text-primary'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <CynbitLogo />
        </Link>

        <nav className="hidden md:flex items-center gap-7 whitespace-nowrap" aria-label="Main Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Overview
          </NavLink>
          <NavLink to="/build" className={navLinkClass}>
            Project Builder
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
          <NavLink to="/admin" className={navLinkClass}>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin
            </span>
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/build"
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap bg-primary hover:bg-primary-hover text-white text-[11px] font-extrabold uppercase tracking-[0.18em] px-6 py-3 rounded-full shadow-md hover:-translate-y-0.5 active:scale-95 transition-all"
          >
            Build Your Project
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-full bg-surface-container text-on-surface hover:bg-surface-highest transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-surface-lowest border-b border-outline-variant/25 px-4 py-5 space-y-3">
          <div className="flex flex-col gap-3">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Overview
            </NavLink>
            <NavLink
              to="/build"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Project Builder
            </NavLink>
            <NavLink
              to="/contact"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </NavLink>
            <NavLink
              to="/admin"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Admin Dashboard
            </NavLink>
          </div>
          <Link
            to="/build"
            onClick={() => setMobileOpen(false)}
            className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-primary text-white text-xs font-extrabold uppercase tracking-[0.18em] px-6 py-3.5 rounded-full"
          >
            Build Your Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
