import { Link } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { TERMS_META, TERMS_SECTIONS } from '../data/termsContent';

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | SICHARA"
        description="Terms & Conditions governing the use of the Sichara website and recruitment & staffing services in India."
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl box-surface p-6 shadow-soft backdrop-blur-sm sm:p-10 lg:p-12">
            {/* Document Header */}
            <div className="flex flex-col gap-4 border-b border-brand-mint pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                  {TERMS_META.brandHeader}
                </p>
                <h1 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
                  {TERMS_META.title}
                </h1>
                <p className="mt-2 text-sm italic text-brand-forest/70">
                  Effective Date: {TERMS_META.effectiveDate}
                </p>
              </div>

              <a
                href="/docs/SICHARA-Terms-and-Conditions.pdf"
                download="SICHARA-Terms-and-Conditions.pdf"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-md bg-brand-deep px-4 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-forest sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>

            <p className="mt-6 text-base leading-relaxed text-brand-forest/85 sm:text-lg">
              {TERMS_META.intro}
            </p>

            {/* 16 Sections */}
            <div className="mt-8 space-y-8">
              {TERMS_SECTIONS.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-heading text-xl font-bold text-brand-forest sm:text-2xl">
                    {section.number}. {section.heading}
                  </h2>

                  {section.paragraphs?.map((text) => (
                    <p
                      key={text}
                      className="mt-2.5 text-base leading-relaxed text-brand-forest/85"
                    >
                      {text}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-6 text-base leading-relaxed text-brand-forest/85 marker:text-brand-primary">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {section.closingParagraph && (
                    <p className="mt-3 text-base leading-relaxed text-brand-forest/85">
                      {section.closingParagraph}
                    </p>
                  )}

                  {section.contactDetails && (
                    <dl className="mt-4 space-y-2 rounded-xl border border-brand-mint bg-brand-mint-soft/50 p-5 text-base">
                      {section.contactDetails.map((item) => (
                        <div key={item.label} className="flex flex-col sm:flex-row sm:gap-2">
                          <dt className="font-semibold text-brand-forest">{item.label}:</dt>
                          <dd className="text-brand-forest/85">{item.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </section>
              ))}
            </div>

            {/* Footer Note + Back Link */}
            <div className="mt-10 flex flex-col gap-4 border-t border-brand-mint pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-semibold text-brand-forest/80">
                {TERMS_META.copyright}
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
