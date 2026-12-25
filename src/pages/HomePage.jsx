import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Check } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import WorkplacePhoto from '../components/WorkplacePhoto';
import HeroMediaShowcase from '../components/HeroMediaShowcase';
import AudienceSpotlightCards from '../components/AudienceSpotlightCards';
import FaqAccordion from '../components/FaqAccordion';
import HomeEnquiryForm from '../components/HomeEnquiryForm';
import HowItWorksCarousel from '../components/HowItWorksCarousel';
import {
  CORE_SOLUTION_FEATURES,
  HIRING_PROCESS_STEPS,
  HOME_FAQS,
  PROBLEM_POINTS,
  SCALE_HIRING_TABS,
} from '../data/homeContent';

const SCALE_ROTATE_MS = 3000;

export default function HomePage() {
  const [activeScaleIndex, setActiveScaleIndex] = useState(0);
  const [scaleVisible, setScaleVisible] = useState(true);
  const [selectedAudience, setSelectedAudience] = useState('');

  const activeScaleTab = SCALE_HIRING_TABS[activeScaleIndex] || SCALE_HIRING_TABS[0];

  // Gently fade out and reappear every 3 seconds through the 4 Scale & Project Hiring programmes
  useEffect(() => {
    let fadeTimer;
    const interval = window.setInterval(() => {
      setScaleVisible(false);
      fadeTimer = window.setTimeout(() => {
        setActiveScaleIndex((prev) => (prev + 1) % SCALE_HIRING_TABS.length);
        setScaleVisible(true);
      }, 380);
    }, SCALE_ROTATE_MS);
    return () => {
      window.clearInterval(interval);
      if (fadeTimer) window.clearTimeout(fadeTimer);
    };
  }, [activeScaleIndex]);

  function handleSelectScaleTab(idx) {
    if (idx === activeScaleIndex) return;
    setScaleVisible(false);
    window.setTimeout(() => {
      setActiveScaleIndex(idx);
      setScaleVisible(true);
    }, 220);
  }

  function scrollToForm(audienceValue) {
    setSelectedAudience(audienceValue);
    const target = document.getElementById('lets-partner');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <>
      <SeoHead
        title="Sichara | Permanent, Temporary & Contract Staffing in India"
        description="Build dependable teams across India without endless resume sorting or hiring surprises. Permanent, temporary, contract, and scale staffing with written terms and zero candidate fees."
      />

      {/* 1. HERO: Desired result + without the fear + supporting visual carousel + dual CTAs */}
      <HeroMediaShowcase onSelectAudience={setSelectedAudience} />

      {/* Clean visual split ("for job seekers" / "for clients") */}
      <AudienceSpotlightCards onSelectAudience={setSelectedAudience} />

      {/* 3. PROBLEM STATEMENT: Show exact frustration + real cost of the problem */}
      <section aria-label="The real cost of broken hiring" className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-deep sm:text-base">
              The Problem
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
              Most hiring delays start before the first interview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-forest/80 sm:text-lg">
              Whether you are trying to fill a critical role or land a genuine opportunity, unclear briefs and unscreened pipelines waste weeks on both sides.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PROBLEM_POINTS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-xl box-surface p-6 shadow-sm backdrop-blur-sm sm:p-7"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-mint text-brand-deep">
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-forest">
                    {item.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-brand-forest/85 sm:text-base">
                    <li>{item.line1}</li>
                    <li className="font-medium text-brand-forest">{item.line2}</li>
                    <li className="border-t border-brand-mint pt-2.5 font-semibold text-brand-deep">
                      {item.line3}
                    </li>
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SOLUTION / VALUE: 7 features (3 core visual cards + 4 auto-shifting scale features), each with Feature + Benefit + Visual */}
      <section aria-label="Our solution and services" className="py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-deep sm:text-base">
              The Sichara Solution
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
              Seven structured ways we match the right people to real roles
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-forest/80 sm:text-lg">
              Every engagement runs on written terms agreed before search begins, human screening on every shortlist, and strict confidentiality for both employers and applicants.
            </p>
          </div>

          {/* Features 1â€“3: Core Hiring Types (Feature + Benefit + Supporting Visual) */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CORE_SOLUTION_FEATURES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl box-surface shadow-soft backdrop-blur-sm"
              >
                <WorkplacePhoto
                  src={item.image}
                  alt={item.imageAlt}
                  aspectClass="aspect-[16/10]"
                  className="rounded-none"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="inline-block rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-brand-forest">
                      {item.badge}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-bold text-brand-forest">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-forest/80">
                      <strong className="font-semibold text-brand-forest">What you get: </strong>
                      {item.feature}
                    </p>
                    <p className="mt-2 border-l-2 border-brand-primary pl-3 text-sm font-medium text-brand-forest">
                      <strong className="font-semibold text-brand-deep">Why it matters: </strong>
                      {item.benefit}
                    </p>
                  </div>
                  <Link
                    to={item.to}
                    className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
                  >
                    <span>Explore {item.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Features 4â€“7: Scale & Project Hiring (3-second auto-shifting tabbed showcase with Benefit + Visual) */}
          <div className="mt-14 sm:mt-16">
            <h3 className="font-heading text-xl font-bold text-brand-forest sm:text-2xl">
              Scale & project hiring programmes
            </h3>

            <div
              role="tablist"
              aria-label="Scale and project hiring programmes"
              className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3"
            >
              {SCALE_HIRING_TABS.map((tab, idx) => {
                const isSelected = idx === activeScaleIndex;
                return (
                  <button
                    key={tab.id}
                    id={`scale-tab-${tab.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`scale-panel-${tab.id}`}
                    onClick={() => handleSelectScaleTab(idx)}
                    className={`rounded-lg px-3.5 py-2 text-left font-heading text-xs font-semibold transition-colors sm:shrink-0 sm:px-4 sm:py-2.5 sm:text-base ${
                      isSelected
                        ? 'bg-brand-deep text-white shadow-sm'
                        : 'bg-white/75 text-brand-forest/75 hover:bg-brand-mint/70 hover:text-brand-forest'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              id={`scale-panel-${activeScaleTab.id}`}
              role="tabpanel"
              aria-labelledby={`scale-tab-${activeScaleTab.id}`}
              className="mt-6 overflow-hidden rounded-xl box-surface p-5 shadow-soft backdrop-blur-sm sm:mt-8 sm:p-10"
            >
              <div
                key={activeScaleTab.id}
                className={`grid items-center gap-6 transition-all duration-500 ease-in-out sm:gap-8 lg:grid-cols-12 lg:gap-12 ${
                  scaleVisible ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
                }`}
              >
                <div className="lg:col-span-6">
                  <h4 className="font-heading text-xl font-bold text-brand-forest sm:text-3xl">
                    {activeScaleTab.headline}
                  </h4>

                  <p className="mt-2.5 text-sm font-semibold text-brand-deep sm:text-base">
                    Benefit: {activeScaleTab.benefit}
                  </p>

                  <p className="mt-3 text-base leading-relaxed text-brand-forest/80">
                    {activeScaleTab.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {activeScaleTab.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                        <span className="text-sm text-brand-forest sm:text-base">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-l-2 border-brand-primary pl-3.5 text-sm text-brand-forest/85">
                    <strong className="font-semibold text-brand-forest">Ideal for: </strong>
                    {activeScaleTab.idealFor}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to={activeScaleTab.to}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-brand-deep px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-forest"
                    >
                      <span>View {activeScaleTab.label}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => scrollToForm('scale')}
                      className="text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
                    >
                      Discuss this programme
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <WorkplacePhoto
                    src={activeScaleTab.image}
                    alt={activeScaleTab.imageAlt}
                    aspectClass="aspect-[4/3]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS: 3-card elevated sliding carousel inspired by boltsundry.com */}
      <HowItWorksCarousel
        steps={HIRING_PROCESS_STEPS}
        onGetStarted={() => scrollToForm('employer')}
      />

      {/* 6. FAQs: Answer remaining questions and objections */}
      <section aria-label="Frequently asked questions" className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-deep sm:text-base">
                FAQs
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-3xl">
                Honest answers before you commit
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand-forest/80">
                Everything from staffing types and written fee agreements to data privacy and zero candidate fees.
              </p>
              <Link
                to="/terms"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
              >
                <span>Read full Terms & Conditions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA: Benefit-driven headline + live enquiry form for visitors still on the fence */}
      <section id="lets-partner" className="scroll-mt-16 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-deep sm:text-base">
            Get Started
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
            Stop losing weeks to guesswork. Start a clear hiring conversation today.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-brand-forest/80 sm:text-lg">
            Share your role requirement or attach your resume in under two minutes. Zero fees for job seekers, written terms before kickoff, and a reply from our team within one business day.
          </p>

          <div className="mt-10">
            <HomeEnquiryForm selectedLookingFor={selectedAudience} />
          </div>
        </div>
      </section>
    </>
  );
}
