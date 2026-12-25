import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Building2, MapPin } from 'lucide-react';

const TYPE_STYLES = {
  Permanent: 'bg-brand-mint text-brand-forest',
  Temporary: 'bg-brand-mint-soft text-brand-deep ring-1 ring-brand-mint',
  Contract: 'bg-brand-forest text-white',
};

export default function JobCard({ job }) {
  const badgeClass = TYPE_STYLES[job.type] || 'bg-brand-mint text-brand-forest';

  return (
    <article className="flex flex-col justify-between rounded-xl box-surface p-6 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-card">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}>
            {job.type}
          </span>
          <span className="text-xs font-medium text-brand-forest/65">{job.workMode}</span>
        </div>

        <h3 className="mt-4 font-heading text-xl font-bold text-brand-forest">
          <Link to={`/jobs/${job.id}`} className="hover:text-brand-deep hover:underline">
            {job.title}
          </Link>
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-brand-forest/75">
          <Building2 className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
          <span>{job.company}</span>
        </p>

        <p className="mt-3 text-base leading-relaxed text-brand-forest/80">{job.summary}</p>

        <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-brand-mint pt-4 text-xs text-brand-forest/80">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-brand-deep" aria-hidden="true" />
            <dd>{job.location}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5 text-brand-deep" aria-hidden="true" />
            <dd>{job.experience}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 pt-2">
        <span className="text-xs text-brand-forest/60">{job.industry}</span>
        <Link
          to={`/jobs/${job.id}`}
          className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
        >
          <span>View role</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
