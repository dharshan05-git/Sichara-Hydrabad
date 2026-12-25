import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Sichara"
        description="The page you are looking for could not be found on Sichara."
      />
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <span className="inline-flex rounded-full bg-brand-mint px-4 py-1.5 font-heading text-sm font-bold text-brand-forest">
            404 — Page not found
          </span>
          <h1 className="mt-5 font-heading text-3xl font-bold text-brand-forest sm:text-4xl">
            We couldn’t find that page
          </h1>
          <p className="mt-3 text-base leading-relaxed text-brand-forest/80">
            The link may have moved or been mistyped. Return to the Home page or explore open jobs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-md bg-brand-deep px-6 py-3 font-heading text-sm font-semibold text-white hover:bg-brand-forest"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Go to Home</span>
            </Link>
            <Link
              to="/jobs"
              className="inline-flex items-center rounded-md border border-brand-deep px-6 py-3 font-heading text-sm font-semibold text-brand-deep hover:bg-brand-mint-soft"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
