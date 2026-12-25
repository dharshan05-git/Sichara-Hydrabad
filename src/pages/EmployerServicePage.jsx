import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, FileText, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import WorkplacePhoto from '../components/WorkplacePhoto';
import EmployerRequirementForm from '../components/EmployerRequirementForm';
import { EMPLOYER_SERVICES } from '../data/employersContent';

export default function EmployerServicePage({ slugOverride }) {
  const { slug: routeSlug } = useParams();
  const activeSlug = slugOverride || routeSlug;
  const service = EMPLOYER_SERVICES.find((item) => item.slug === activeSlug);

  if (!service) {
    return (
      <>
        <SeoHead
          title="Service Not Found | Sichara Employers"
          description="Explore Sichara's recruitment and staffing solutions."
        />
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
            <div className="rounded-2xl box-surface p-8 shadow-soft">
              <h1 className="font-heading text-2xl font-bold text-brand-forest sm:text-3xl">
                Hiring solution not found
              </h1>
              <p className="mt-3 text-base text-brand-forest/80">
                Browse all Permanent, Temporary, Contract, and scale hiring services on our Employers page.
              </p>
              <Link
                to="/employers"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-brand-deep px-5 py-2.5 font-heading text-sm font-semibold text-white hover:bg-brand-forest"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Employer Solutions</span>
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const otherServices = EMPLOYER_SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <SeoHead
        title={`${service.title} | Employers | Sichara`}
        description={`${service.shortDescription} ${service.headline}`}
      />

      {/* Hero Band */}
      <section className="bg-brand-forest py-12 text-white sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-brand-mint/90">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/employers" className="hover:text-white hover:underline">
                  Employers
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-white">{service.title}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-leaf">
                {service.group}
              </p>
              <h1 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-brand-mint sm:text-xl">
                {service.headline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-mint/90">
                {service.overview}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href="#requirement-form"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-brand-deep px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-primary"
                >
                  <span>Request {service.navLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/terms"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/75 px-6 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-forest"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Terms & Conditions</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <WorkplacePhoto
                src={service.image}
                alt={service.imageAlt}
                aspectClass="aspect-[4/3]"
                className="shadow-soft"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts */}
      <section aria-label="Engagement overview" className="py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid gap-4 rounded-xl box-surface p-5 shadow-soft backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-4 sm:p-6">
            {service.facts.map((fact) => (
              <div key={fact.label} className="border-l-2 border-brand-primary pl-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-brand-forest/65">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-heading text-base font-bold text-brand-forest">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What's Included + Ideal For */}
      <section className="py-8 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-xl box-surface p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:col-span-7">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                Scope of services
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-3xl">
                What this engagement covers
              </h2>
              <ul className="mt-6 space-y-3">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-brand-forest/85">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl box-surface p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:col-span-5">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                Best suited for
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-3xl">
                Common hiring needs
              </h2>
              <ul className="mt-6 space-y-3">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-brand-leaf pl-3.5 text-base leading-relaxed text-brand-forest/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Terms & Conditions Alignment */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl box-surface p-6 shadow-soft backdrop-blur-sm sm:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-brand-mint pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                  <ShieldCheck className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                  <span>Grounded in our Terms & Conditions</span>
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-3xl">
                  Key terms governing {service.title.toLowerCase()}
                </h2>
              </div>
              <Link
                to="/terms"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
              >
                <span>Read full Terms & Conditions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {service.termsNotes.map((note) => (
                <div key={note.heading} className="rounded-xl border border-brand-mint bg-brand-mint-soft/45 p-5">
                  <h3 className="font-heading text-base font-bold text-brand-forest">
                    {note.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-forest/85">{note.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pre-selected Submit a Requirement Form */}
      <section id="requirement-form" className="scroll-mt-20 py-10 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
              Submit a Requirement
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
              Enquire about {service.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-brand-forest/80">
              Share your role title, openings, location, and target start date. Fees and terms are always agreed in writing before sourcing starts.
            </p>
          </div>
          <div className="mt-8">
            <EmployerRequirementForm defaultHiringType={service.formValue} />
          </div>
        </div>
      </section>

      {/* Explore Other Employer Services */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-brand-forest">
            Other hiring solutions
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to={`/employers/${other.slug}`}
                className="group flex flex-col justify-between rounded-xl box-surface p-5 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-card"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-deep">
                    {other.group}
                  </span>
                  <h3 className="mt-1.5 font-heading text-lg font-bold text-brand-forest group-hover:text-brand-deep">
                    {other.title}
                  </h3>
                  <p className="mt-1 text-sm text-brand-forest/75">{other.shortDescription}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-deep">
                  <span>Explore service</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
