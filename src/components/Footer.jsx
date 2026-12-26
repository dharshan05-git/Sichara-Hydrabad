import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import SicharaLogo from './SicharaLogo';
import { SITEMAP_SECTIONS } from '../data/siteNavigation';

export default function Footer() {
  return (
    <footer className="bg-brand-forest text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Sichara Home" className="inline-flex">
              <SicharaLogo variant="dark" />
            </Link>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-brand-mint/90">
              People-first Permanent, Temporary, and Contract staffing across India—helping teams grow steadily and professionals find meaningful work.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-brand-mint/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-leaf" aria-hidden="true" />
                <span>[39-140, Papireddy Nagar, Road No. 1, B-Block, Opp. St. Antony's High School, Balanagar, Hyderabad - 500 037]</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-leaf" aria-hidden="true" />
                <span>[+91 86880 63340]</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-leaf" aria-hidden="true" />
                <span>[info@sichara.org]</span>
              </li>
            </ul>
          </div>

          {/* Sitemap columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {SITEMAP_SECTIONS.map((section) => (
              <div key={section.title}>
                <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-leaf">
                  {section.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-sm text-brand-mint/90 transition-colors hover:text-white hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-sm text-brand-mint/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sichara. All rights reserved.</p>
          <p className="text-xs text-brand-mint/70">
            Note: No placement fee is ever charged to job seekers.
          </p>
        </div>
      </div>
    </footer>
  );
}
