import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, Building2, Check, Clock, IndianRupee, MapPin } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import CandidateResumeForm from '../components/CandidateResumeForm';
import { useJobs } from '../hooks/useJobs';

export default function JobDetailPage() {
  const { id } = useParams();
  const { jobs, loading } = useJobs();
  const job = jobs.find((item) => item.id === id);

  if (!job && !loading) {
    return (
      <>
        <SeoHead
          title="Role Not Found | Sichara Jobs"
          description="This job listing may have closed or moved."
        />
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
            <div className="rounded-2xl box-surface p-8 shadow-soft">
              <h1 className="font-heading text-2xl font-bold text-brand-forest sm:text-3xl">
                This opening is no longer available
              </h1>
              <p className="mt-3 text-base text-brand-forest/80">
                The position may have been filled or archived. Browse other current roles or upload your resume for future openings.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/jobs"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-brand-deep px-5 py-2.5 font-heading text-sm font-semibold text-white hover:bg-brand-forest"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All open jobs</span>
                </Link>
                <Link
                  to="/#lets-partner"
                  className="inline-flex min-h-[44px] items-center rounded-md border border-brand-deep px-5 py-2.5 font-heading text-sm font-semibold text-brand-deep hover:bg-brand-mint-soft"
                >
                  Upload resume
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  if (!job) {
    return (
      <section className="py-20 text-center">
        <p className="text-base text-brand-forest">Loading role details...</p>
      </section>
    );
  }

  return (
    <>
      <SeoHead
        title={`${job.title} | Sichara Jobs`}
        description={`${job.type} opportunity in ${job.location} (${job.workMode}). ${job.summary}`}
      />

      <section className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all open jobs</span>
          </Link>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: full job specification */}
            <article className="rounded-2xl box-surface p-6 shadow-soft backdrop-blur-sm sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex rounded-full bg-brand-mint px-3.5 py-1 text-xs font-semibold text-brand-forest">
                  {job.type}
                </span>
                <span className="inline-flex rounded-full bg-brand-mint-soft px-3.5 py-1 text-xs font-semibold text-brand-deep">
                  {job.workMode}
                </span>
                <span className="text-xs text-brand-forest/65">{job.postedLabel}</span>
              </div>

              <h1 className="mt-4 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
                {job.title}
              </h1>

              <p className="mt-2 flex items-center gap-2 text-base font-medium text-brand-forest/80">
                <Building2 className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                <span>{job.company}</span>
              </p>

              {/* Key facts grid */}
              <dl className="mt-6 grid gap-4 rounded-xl border border-brand-mint bg-brand-mint-soft/50 p-4 text-sm sm:grid-cols-2 sm:p-5">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-brand-forest/65">Location</dt>
                    <dd className="font-semibold text-brand-forest">{job.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-brand-forest/65">Experience</dt>
                    <dd className="font-semibold text-brand-forest">{job.experience}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-brand-forest/65">Industry</dt>
                    <dd className="font-semibold text-brand-forest">{job.industry}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-brand-forest/65">Compensation</dt>
                    <dd className="font-semibold text-brand-forest">{job.compensation}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 space-y-8">
                <section>
                  <h2 className="font-heading text-xl font-bold text-brand-forest">Role summary</h2>
                  <p className="mt-2.5 text-base leading-relaxed text-brand-forest/85">
                    {job.summary}
                  </p>
                </section>

                {job.responsibilities?.length > 0 && (
                  <section>
                    <h2 className="font-heading text-xl font-bold text-brand-forest">
                      Key responsibilities
                    </h2>
                    <ul className="mt-3 space-y-2.5">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-base text-brand-forest/85">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {job.requirements?.length > 0 && (
                  <section>
                    <h2 className="font-heading text-xl font-bold text-brand-forest">
                      What we look for
                    </h2>
                    <ul className="mt-3 space-y-2.5">
                      {job.requirements.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-base text-brand-forest/85">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </article>

            {/* Right column: Apply now form */}
            <aside id="apply-now" className="lg:col-span-5">
              <div className="mb-4">
                <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                  Apply now
                </p>
                <h2 className="mt-1 font-heading text-2xl font-bold text-brand-forest">
                  Submit your application
                </h2>
              </div>
              <CandidateResumeForm job={job} />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
