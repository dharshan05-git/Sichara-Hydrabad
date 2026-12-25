import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const STEP_ROTATE_MS = 3000;

function StepCard({ item, isCenter, onSelect, onAction }) {
  const CardWrapper = isCenter ? 'div' : 'button';

  return (
    <CardWrapper
      {...(!isCenter
        ? {
            type: 'button',
            onClick: onSelect,
            'aria-label': `View step ${item.step}: ${item.title}`,
          }
        : {})}
      className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl box-surface text-left transition-all duration-[1100ms] ease-out ${
        isCenter
          ? 'z-10 scale-100 opacity-100 shadow-soft ring-1 ring-brand-deep/20'
          : 'scale-[0.93] opacity-90 shadow-sm hover:opacity-100'
      }`}
    >
      {/* Top image area */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-mint">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-full bg-brand-deep/95 px-3 py-1 font-heading text-xs font-bold tracking-wider text-white backdrop-blur-sm">
          STEP {item.step}
        </span>
      </div>

      {/* Bottom box-surface bar matching website cards */}
      <div className="flex flex-1 items-end justify-between gap-4 p-5 text-brand-forest sm:p-6">
        <div className="min-w-0 flex-1">
          <h3 className={`font-heading font-bold text-brand-forest ${isCenter ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'}`}>
            {item.title}
          </h3>
          <p className={`mt-1.5 leading-relaxed text-brand-forest/85 ${isCenter ? 'text-sm' : 'line-clamp-2 text-xs sm:text-sm'}`}>
            {item.description}
          </p>
        </div>

        {isCenter ? (
          <button
            type="button"
            onClick={onAction}
            aria-label={`Get started with ${item.title}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-deep text-white transition-transform duration-200 hover:scale-105 hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-deep"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-deep/90 text-white transition-transform duration-200 group-hover:scale-105"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        )}
      </div>
    </CardWrapper>
  );
}

export default function HowItWorksCarousel({ steps, onGetStarted }) {
  const total = steps.length;
  // Reverse track order so sliding left-to-right advances Step 01 -> 02 -> 03 -> 04
  const reversedSteps = [...steps].reverse();
  const extendedSteps = [...reversedSteps, ...reversedSteps, ...reversedSteps];

  // Start with Step 01 in the center slot (reversedSteps[total - 1] is Step 01, so center = 2*total - 1 => trackIndex = 2*total - 2)
  const [trackIndex, setTrackIndex] = useState(total * 2 - 2);
  const [isSnapping, setIsSnapping] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Slide from left to right every 3 seconds (decrementing trackIndex moves track left-to-right)
  useEffect(() => {
    if (reducedMotion || total <= 1) return undefined;
    const timer = window.setInterval(() => {
      setIsSnapping(false);
      setTrackIndex((prev) => prev - 1);
    }, STEP_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [trackIndex, reducedMotion, total]);

  function handleTransitionEnd(e) {
    if (e.target !== e.currentTarget) return;
    if (trackIndex <= 0 || trackIndex >= total * 2) {
      setIsSnapping(true);
      const normalized = ((trackIndex % total) + total) % total + total;
      setTrackIndex(normalized);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setIsSnapping(false);
        });
      });
    }
  }

  function slideLeft() {
    setIsSnapping(false);
    setTrackIndex((prev) => prev + 1);
  }

  function slideRight() {
    setIsSnapping(false);
    setTrackIndex((prev) => prev - 1);
  }

  const activeStepObj = extendedSteps[trackIndex + 1] || steps[0];

  return (
    <section aria-label="How it works" className="py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-deep sm:text-base">
            How It Works
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
            <span className="inline-block rounded-sm bg-[#C7E9A5] px-2.5 py-0.5 text-brand-forest">
              Four straightforward steps
            </span>{' '}
            from brief to joining day
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-forest/80">
            No lock-in surprises. Terms are agreed in writing before search starts, and job seekers never pay a fee.
          </p>
        </div>

        {/* Carousel wrapper with arrows on both sides of the boxes */}
        <div className="relative mt-8 md:mt-10">
          {/* Left side arrow */}
          <button
            type="button"
            onClick={slideLeft}
            aria-label="Previous step"
            className="absolute left-1 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-brand-forest/20 bg-white/95 text-brand-forest shadow-soft backdrop-blur-sm transition-colors hover:border-brand-deep hover:bg-brand-deep hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-deep md:-left-4 md:h-11 md:w-11"
          >
            <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
          </button>

          {/* Right side arrow */}
          <button
            type="button"
            onClick={slideRight}
            aria-label="Next step"
            className="absolute right-1 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-brand-forest/20 bg-white/95 text-brand-forest shadow-soft backdrop-blur-sm transition-colors hover:border-brand-deep hover:bg-brand-deep hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-deep md:-right-4 md:h-11 md:w-11"
          >
            <ArrowRight className="h-4 w-4 md:h-5 md:w-5" aria-hidden="true" />
          </button>

          {/* Desktop & Tablet: continuous 3-card track sliding from left to right */}
          <div className="hidden overflow-hidden py-3 md:block md:px-4">
            <div
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(-${(trackIndex * 100) / 3}%, 0, 0)`,
              }}
              className={`flex items-stretch ${
                isSnapping ? 'transition-none' : 'transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
            >
              {extendedSteps.map((item, idx) => {
                const isCenter = idx === trackIndex + 1;
                return (
                  <div key={`${item.step}-${idx}`} className="w-1/3 flex-none px-2.5">
                    <StepCard
                      item={item}
                      isCenter={isCenter}
                      onSelect={() => {
                        setIsSnapping(false);
                        setTrackIndex(idx - 1);
                      }}
                      onAction={onGetStarted}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile: continuous single-card track sliding from left to right */}
          <div className="md:hidden">
            <div className="overflow-hidden py-1">
              <div
                onTransitionEnd={handleTransitionEnd}
                style={{
                  transform: `translate3d(-${(trackIndex + 1) * 100}%, 0, 0)`,
                }}
                className={`flex items-stretch ${
                  isSnapping ? 'transition-none' : 'transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
                }`}
              >
                {extendedSteps.map((item, idx) => (
                  <div key={`mobile-${item.step}-${idx}`} className="w-full flex-none px-1">
                    <StepCard
                      item={item}
                      isCenter
                      onSelect={() => {}}
                      onAction={onGetStarted}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Select process step">
              {steps.map((step, idx) => (
                <button
                  key={step.step}
                  type="button"
                  role="tab"
                  aria-selected={step.step === activeStepObj.step}
                  aria-label={`Step ${step.step}: ${step.title}`}
                  onClick={() => {
                    setIsSnapping(false);
                    setTrackIndex(total * 2 - 2 - idx);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    step.step === activeStepObj.step ? 'w-7 bg-brand-deep' : 'w-2.5 bg-brand-forest/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
