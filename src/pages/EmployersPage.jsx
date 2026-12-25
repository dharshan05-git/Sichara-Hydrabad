import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileText } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import EmployerRequirementForm from '../components/EmployerRequirementForm';
import { EMPLOYER_HIRING_GROUPS, EMPLOYER_TERMS_PILLARS } from '../data/employersContent';

export default function EmployersPage() {
  return (
    <>
      <SeoHead
        title="Employers | Permanent, Temporary, Contract & Scale Hiring | Sichara"
        description="Explore Sichara's hiring solutionsâ€”Permanent, Temporary, Contract, Project-Based, Volume/Bulk, Campus & Fresher, and Global & Offshore hiringâ€”and submit a requirement."
      />

      {/* Hero */}
      <section className="bg-brand-forest py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-leaf">
              For Employers Â· India Recruitment & Staffing
            </p>
            <h1 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">
              Clear hiring models, agreed terms, dependable screening
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-mint sm:text-lg">
              Explore our Permanent, Temporary, Contract, and scale hiring services below. Every engagement runs on transparent, mutually agreed written terms before search begins.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#requirement-form"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-brand-deep px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-primary"
              >
                <span>Submit a requirement</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/terms"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/75 px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-forest"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Read Terms & Conditions</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Two Employer Service Groups matching the Employers dropdown */}
      {EMPLOYER_HIRING_GROUPS.map((group) => (
        <section key={group.id} id={group.id} className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                {group.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
                {group.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand-forest/80 sm:text-lg">
                {group.description}
              </p>
            </div>

            <div
              className={`mt-8 grid gap-6 ${
                group.items.length === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {group.items.map((service) => (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-24 flex flex-col justify-between rounded-xl box-surface p-6 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-card sm:p-8"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-deep">
                      {service.group}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-brand-forest sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-brand-forest/80">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-brand-mint pt-4">
                      {service.included.slice(0, 3).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-forest/85"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={`/employers/${service.slug}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 font-heading text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
                    >
                      <span>View full page & terms</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Terms & Engagement Framework */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                Working Terms
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
                Key terms for every employer engagement
              </h2>
            </div>
            <Link
              to="/terms"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
            >
              <span>View full Terms & Conditions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EMPLOYER_TERMS_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl box-surface p-6 shadow-sm backdrop-blur-sm"
              >
                <span className="inline-block rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-brand-forest">
                  {pillar.clause}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-brand-forest">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-forest/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full 9-Field Requirement Form */}
      <section id="requirement-form" className="scroll-mt-20 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
              Start Hiring
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
              Submit a requirement
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-brand-forest/80 sm:text-lg">
              Share your role details, openings, city, and target start date. Our staffing coordinator will confirm scope and commercial terms before sourcing begins.
            </p>
          </div>

          <div className="mt-8">
            <EmployerRequirementForm />
          </div>
        </div>
      </section>
    </>
  );
}
