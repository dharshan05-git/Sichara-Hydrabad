import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import JobCard from '../components/JobCard';
import { useJobs } from '../hooks/useJobs';
import { JOB_TYPES } from '../data/jobs';

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { jobs, source, loading } = useJobs();

  const [keyword, setKeyword] = useState(searchParams.get('q') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || '');
  const [selectedIndustry, setSelectedIndustry] = useState(searchParams.get('industry') || '');
  const [selectedExperience, setSelectedExperience] = useState(searchParams.get('experience') || '');

  const locations = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.location).filter(Boolean))).sort(),
    [jobs]
  );
  const industries = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.industry).filter(Boolean))).sort(),
    [jobs]
  );
  const experienceBands = useMemo(
    () => Array.from(new Set(jobs.map((j) => j.experienceBand).filter(Boolean))),
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const locFilter = selectedLocation.trim().toLowerCase();

    return jobs.filter((job) => {
      if (selectedType && job.type.toLowerCase() !== selectedType.toLowerCase()) return false;
      if (selectedIndustry && job.industry !== selectedIndustry) return false;
      if (selectedExperience && job.experienceBand !== selectedExperience) return false;

      if (locFilter && !job.location.toLowerCase().includes(locFilter)) {
        return false;
      }

      if (q) {
        const haystack = [
          job.title,
          job.company,
          job.industry,
          job.location,
          job.summary,
          ...(job.requirements || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [jobs, keyword, selectedType, selectedLocation, selectedIndustry, selectedExperience]);

function clearAllFilters() {
  setKeyword('');
  setSelectedType('');
  setSelectedLocation('');
  setSelectedIndustry('');
  setSelectedExperience('');
  setSearchParams({});
}

const hasActiveFilters = Boolean(
  keyword || selectedType || selectedLocation || selectedIndustry || selectedExperience
);

return (
  <>
    <SeoHead
      title="Open Jobs | Permanent, Temporary & Contract Roles | Sichara"
      description="Browse open Permanent, Temporary, and Contract jobs across India by role, location, industry, and experience."
    />

    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
              Job Board Â· Free to Apply
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold text-brand-forest sm:text-5xl">
              Open positions across India
            </h1>
            <p className="mt-3 text-base leading-relaxed text-brand-forest/80 sm:text-lg">
              Filter by engagement type, city, industry, or experience level.
            </p>
          </div>

          <Link
            to="/#lets-partner"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-brand-deep px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-forest"
          >
            <span>Upload resume instead</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Filter Panel */}
        <div className="mt-8 rounded-xl box-surface p-5 shadow-soft backdrop-blur-sm sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label htmlFor="jobs-keyword" className="block text-xs font-semibold text-brand-forest/75">
                Search role or skill
              </label>
              <div className="relative mt-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-forest/45"
                  aria-hidden="true"
                />
                <input
                  id="jobs-keyword"
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Title, skill, keyword"
                  className="w-full rounded-md border border-brand-forest/20 bg-white py-2.5 pl-9 pr-3 text-base text-brand-forest focus:border-brand-deep sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="jobs-type" className="block text-xs font-semibold text-brand-forest/75">
                Job type
              </label>
              <select
                id="jobs-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="mt-1 w-full rounded-md border border-brand-forest/20 bg-white px-3 py-2.5 text-base text-brand-forest focus:border-brand-deep sm:text-sm"
              >
                <option value="">All types</option>
                {JOB_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="jobs-location" className="block text-xs font-semibold text-brand-forest/75">
                Location
              </label>
              <select
                id="jobs-location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="mt-1 w-full rounded-md border border-brand-forest/20 bg-white px-3 py-2.5 text-base text-brand-forest focus:border-brand-deep sm:text-sm"
              >
                <option value="">All locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="jobs-industry" className="block text-xs font-semibold text-brand-forest/75">
                Industry
              </label>
              <select
                id="jobs-industry"
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="mt-1 w-full rounded-md border border-brand-forest/20 bg-white px-3 py-2.5 text-base text-brand-forest focus:border-brand-deep sm:text-sm"
              >
                <option value="">All industries</option>
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="jobs-experience" className="block text-xs font-semibold text-brand-forest/75">
                Experience
              </label>
              <select
                id="jobs-experience"
                value={selectedExperience}
                onChange={(e) => setSelectedExperience(e.target.value)}
                className="mt-1 w-full rounded-md border border-brand-forest/20 bg-white px-3 py-2.5 text-base text-brand-forest focus:border-brand-deep sm:text-sm"
              >
                <option value="">All experience levels</option>
                {experienceBands.map((band) => (
                  <option key={band} value={band}>
                    {band}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-brand-mint pt-4 text-xs text-brand-forest/75">
            <span>
              Showing <strong>{filteredJobs.length}</strong> of {jobs.length} open{' '}
              {jobs.length === 1 ? 'role' : 'roles'}
              {!loading && source !== 'local' ? ` Â· Synced live from ${source}` : ''}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-deep hover:text-brand-forest hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Results Grid */}
        {loading ? (
          <div className="mt-8 rounded-xl box-surface p-8 text-center shadow-sm sm:p-12">
            <p className="font-heading text-lg font-semibold text-brand-forest">
              Loading open roles...
            </p>
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl box-surface p-8 text-center shadow-sm sm:p-12">
            <h2 className="font-heading text-2xl font-bold text-brand-forest">
              No exact match for these filters
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-base text-brand-forest/80">
              Try clearing a filter or upload your resume so our recruitment team can reach out as soon as a matching role opens.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex min-h-[44px] items-center rounded-md border border-brand-deep px-5 py-2.5 font-heading text-sm font-semibold text-brand-deep hover:bg-brand-mint-soft"
              >
                Clear filters
              </button>
              <Link
                to="/#lets-partner"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-brand-deep px-5 py-2.5 font-heading text-sm font-semibold text-white hover:bg-brand-forest"
              >
                <span>Upload your resume</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  </>
);
}
