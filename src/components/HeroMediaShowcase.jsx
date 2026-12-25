import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const HERO_MEDIA_SLIDES = [
  {
    id: 'workplace-reel',
    type: 'video',
    src: '/videos/hero-workplace.mp4',
    poster: '/images/hero-indian-office.jpg',
    alt: 'Workplace video featuring Indian hiring and engineering teams collaborating',
  },
  {
    id: 'office-collab',
    type: 'image',
    src: '/images/hero-indian-office.jpg',
    alt: 'Indian hiring lead and team manager reviewing talent plans together in a bright sunlit office',
  },
  {
    id: 'team-standup',
    type: 'image',
    src: '/images/scale-team-india.jpg',
    alt: 'Indian engineers and operations specialists collaborating during a stand-up discussion',
  },
  {
    id: 'candidate-mentor',
    type: 'image',
    src: '/images/candidate-growth-india.jpg',
    alt: 'Young Indian professional discussing career progression with a mentor in a bright workspace',
  },
];

const IMAGE_DURATION_MS = 4500;

export default function HeroMediaShowcase({ slides = HERO_MEDIA_SLIDES, onSelectAudience }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef(null);
  const touchStartX = useRef(null);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const activeSlide = slides[activeIndex] || slides[0];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const isFallbackVideo = activeSlide.type === 'video' && videoFailed;
    if (activeSlide.type === 'image' || isFallbackVideo) {
      const timer = window.setTimeout(handleNext, IMAGE_DURATION_MS);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [activeIndex, activeSlide.type, handleNext, reducedMotion, videoFailed]);

  useEffect(() => {
    if (activeSlide.type !== 'video' || !videoRef.current || videoFailed) return;
    const el = videoRef.current;
    if (!reducedMotion) {
      el.currentTime = 0;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  }, [activeIndex, activeSlide.type, reducedMotion, videoFailed]);

  function handleCtaClick(event, optionValue) {
    event.preventDefault();
    if (onSelectAudience) {
      onSelectAudience(optionValue);
    }
    const target = document.getElementById('lets-partner');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleTouchStart(event) {
    touchStartX.current = event.touches?.[0]?.clientX ?? null;
  }

  function handleTouchEnd(event) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches?.[0]?.clientX ?? null;
    if (endX !== null) {
      const delta = endX - touchStartX.current;
      if (Math.abs(delta) > 45) {
        if (delta < 0) handleNext();
        else handlePrev();
      }
    }
    touchStartX.current = null;
  }

  return (
    <section
      aria-label="Sichara hero showcase"
      className="py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Copy + Dual Path CTAs */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center rounded-full border border-brand-deep/20 bg-[#F3FBE6] px-3.5 py-1 font-heading text-xs font-bold uppercase tracking-[0.14em] text-brand-deep sm:text-sm">
              Permanent · Temporary · Contract
            </p>

            <h1 className="mt-4 font-heading text-[30px] font-bold leading-[1.15] text-brand-forest sm:text-5xl lg:text-[50px]">
              Build dependable teams across India —{' '}
              <span className="inline-block rounded-sm bg-[#C7E9A5] px-2 py-0.5 text-brand-forest">
                without hiring surprises.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-forest/80 sm:mt-5 sm:text-lg">
              Human-screened shortlists, written terms agreed upfront, and zero fees for job seekers across IT and Non-IT roles.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#lets-partner"
                onClick={(e) => handleCtaClick(e, 'hiring')}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 py-3 font-heading text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-forest"
              >
                <span>I want to hire</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#lets-partner"
                onClick={(e) => handleCtaClick(e, 'job')}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-brand-forest/25 bg-white/80 px-6 py-3 font-heading text-sm font-semibold text-brand-forest transition-colors hover:border-brand-deep hover:bg-brand-deep hover:text-white"
              >
                I want a job
              </a>
            </div>

            <p className="mt-5 text-xs font-medium tracking-wide text-brand-forest/70 sm:text-sm">
              IT & Non-IT recruitment · Written terms before kickoff · Confidential & compliant in India
            </p>
          </div>

          {/* Right: Framed Workplace Video & Photo Carousel */}
          <div
            aria-roledescription="carousel"
            aria-label="Indian workplace showcase"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl box-surface p-2.5 shadow-soft sm:p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-brand-forest">
                {activeSlide.type === 'video' && !videoFailed ? (
                  <video
                    ref={videoRef}
                    key={activeSlide.id}
                    src={activeSlide.src}
                    poster={activeSlide.poster}
                    muted
                    playsInline
                    autoPlay={!reducedMotion}
                    onEnded={() => {
                      if (!reducedMotion) handleNext();
                    }}
                    onError={() => setVideoFailed(true)}
                    aria-label={activeSlide.alt}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <img
                    key={activeSlide.id}
                    src={activeSlide.type === 'video' ? activeSlide.poster : activeSlide.src}
                    alt={activeSlide.alt}
                    className="h-full w-full object-cover object-center"
                  />
                )}

                {/* Subtle bottom gradient for clean controls contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-forest/65 to-transparent"
                />

                {/* Bottom controls bar inside media frame */}
                <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero media slides">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        aria-label={`Show slide ${idx + 1}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIndex ? 'w-6 bg-white' : 'w-2 bg-white/55 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous slide"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-forest shadow-sm transition-colors hover:bg-brand-deep hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next slide"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-forest shadow-sm transition-colors hover:bg-brand-deep hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
