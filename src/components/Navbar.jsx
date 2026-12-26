import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import SicharaLogo from './SicharaLogo';
import { EMPLOYER_NAV_GROUPS, MAIN_NAV_LINKS } from '../data/siteNavigation';

export default function Navbar() {
  const [employersOpen, setEmployersOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileEmployersOpen, setMobileEmployersOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  // Close menus on route navigation
  useEffect(() => {
    setEmployersOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    function handleOutsideClick(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setEmployersOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setEmployersOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center rounded-lg px-3 py-2 font-heading text-[15px] font-semibold transition-colors ${isActive
      ? 'bg-brand-mint text-brand-forest'
      : 'text-brand-forest hover:bg-brand-mint-soft hover:text-brand-deep'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand-deep focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="Sichara Home"
          className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-none"
        >
          <SicharaLogo variant="light" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {MAIN_NAV_LINKS.map((item) => {
            if (!item.hasMenu) {
              return (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
                  {item.label}
                </NavLink>
              );
            }

            const isEmployersRoute = location.pathname.startsWith('/employers');

            return (
              <div
                key={item.to}
                ref={dropdownRef}
                className="relative"
                onMouseLeave={() => setEmployersOpen(false)}
              >
                <div className="inline-flex items-center">
                  <NavLink
                    to={item.to}
                    className={`inline-flex items-center rounded-l-lg py-2 pl-3 pr-1.5 font-heading text-[15px] font-semibold transition-colors ${isEmployersRoute
                      ? 'bg-brand-mint text-brand-forest'
                      : 'text-brand-forest hover:bg-brand-mint-soft hover:text-brand-deep'
                      }`}
                  >
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    aria-expanded={employersOpen}
                    aria-controls="employers-desktop-menu"
                    aria-label="Toggle Employers sub-menu"
                    onClick={() => setEmployersOpen((prev) => !prev)}
                    onMouseEnter={() => setEmployersOpen(true)}
                    className={`inline-flex items-center rounded-r-md py-2 pl-1 pr-2.5 text-sm font-semibold transition-colors ${isEmployersRoute || employersOpen
                      ? 'bg-brand-mint text-brand-forest'
                      : 'text-brand-forest hover:bg-brand-mint-soft hover:text-brand-deep'
                      }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${employersOpen ? 'rotate-180' : ''
                        }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {employersOpen && (
                  <div
                    id="employers-desktop-menu"
                    className="absolute left-1/2 top-full mt-2 w-[600px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl border border-brand-mint bg-white p-6 shadow-soft"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      {EMPLOYER_NAV_GROUPS.map((group) => (
                        <div key={group.groupLabel}>
                          <p className="mb-3 border-b border-brand-mint pb-2 font-body text-xs font-bold uppercase tracking-widest text-brand-deep">
                            {group.groupLabel}
                          </p>
                          <ul className="space-y-1.5">
                            {group.items.map((sub) => (
                              <li key={sub.to}>
                                <Link
                                  to={sub.to}
                                  className="block rounded-xl p-2.5 transition-colors hover:bg-brand-mint-soft"
                                >
                                  <span className="block font-heading text-sm font-semibold text-brand-forest">
                                    {sub.label}
                                  </span>
                                  <span className="mt-0.5 block text-xs leading-relaxed text-brand-forest/75">
                                    {sub.description}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile hamburger */}
        <div className="flex items-center gap-3">
          <Link
            to="/employers#requirement-form"
            className="hidden rounded-md bg-brand-deep px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-forest sm:inline-flex"
          >
            Hire talent
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-mint bg-white text-brand-forest hover:bg-brand-mint-soft lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-brand-mint bg-white px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="space-y-1">
            {MAIN_NAV_LINKS.map((item) => {
              if (!item.hasMenu) {
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-2.5 font-heading text-base font-semibold ${isActive
                        ? 'bg-brand-mint text-brand-forest'
                        : 'text-brand-forest hover:bg-brand-mint-soft'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.to} className="rounded-xl bg-brand-mint-soft/50 p-1">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      className="flex-1 rounded-lg px-3 py-2 font-heading text-base font-semibold text-brand-forest"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={mobileEmployersOpen}
                      aria-label="Toggle Employers sub-menu"
                      onClick={() => setMobileEmployersOpen((prev) => !prev)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-brand-forest hover:bg-brand-mint"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${mobileEmployersOpen ? 'rotate-180' : ''
                          }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {mobileEmployersOpen && (
                    <div className="mt-1 space-y-4 px-3 pb-3 pt-2">
                      {EMPLOYER_NAV_GROUPS.map((group) => (
                        <div key={group.groupLabel}>
                          <p className="mb-1.5 font-body text-xs font-bold uppercase tracking-widest text-brand-deep">
                            {group.groupLabel}
                          </p>
                          <ul className="space-y-1 border-l-2 border-brand-mint pl-3">
                            {group.items.map((sub) => (
                              <li key={sub.to}>
                                <Link
                                  to={sub.to}
                                  className="block py-2 text-sm font-medium text-brand-forest hover:text-brand-deep"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3">
              <Link
                to="/employers#requirement-form"
                className="flex w-full items-center justify-center rounded-md bg-brand-deep px-5 py-3 font-heading text-base font-semibold text-white hover:bg-brand-forest"
              >
                Hire talent
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
