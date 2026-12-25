/**
 * Dual spotlight cards ("for job seekers" and "for clients") without circle overlays.
 * Clicking either card scrolls smoothly to #lets-partner and pre-selects the matching option.
 */
export default function AudienceSpotlightCards({ onSelectAudience }) {
  function handleCardClick(event, optionValue) {
    event.preventDefault();
    if (onSelectAudience) {
      onSelectAudience(optionValue);
    }
    const target = document.getElementById('lets-partner');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section aria-label="For job seekers and for clients" className="bg-transparent py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {/* Card 1: For Job Seekers */}
          <a
            href="#lets-partner"
            onClick={(e) => handleCardClick(e, 'job')}
            className="group relative block aspect-[16/10] overflow-hidden rounded-2xl bg-brand-forest focus-visible:outline-none sm:aspect-[16/11]"
          >
            <img
              src="/images/candidate-growth-india.jpg"
              alt="Young Indian professional reviewing career opportunities in a bright workspace"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-brand-forest/85 via-brand-forest/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                for job seekers
              </h2>
            </div>
          </a>

          {/* Card 2: For Clients */}
          <a
            href="#lets-partner"
            onClick={(e) => handleCardClick(e, 'hiring')}
            className="group relative block aspect-[16/10] overflow-hidden rounded-2xl bg-brand-forest focus-visible:outline-none sm:aspect-[16/11]"
          >
            <img
              src="/images/scale-team-india.jpg"
              alt="Indian engineers and operations leads collaborating around a meeting table"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-brand-forest/85 via-brand-forest/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                for clients
              </h2>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
