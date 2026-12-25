import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, FileText, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import HomeEnquiryForm from '../components/HomeEnquiryForm';

const OFFICE_ADDRESS =
  "39-140, Papireddy Nagar, Road No. 1, B-Block, Opp. St. Antony's High School, Balanagar, Hyderabad - 500 037";
const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  'Papireddy Nagar, Road No. 1, Balanagar, Hyderabad 500037'
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
const MAPS_DIRECT_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  '39-140, Papireddy Nagar, Road No. 1, B-Block, Balanagar, Hyderabad 500037'
)}`;

export default function ContactPage() {
  const [audience, setAudience] = useState('hiring');

  return (
    <>
      <SeoHead
        title="Contact Sichara | Recruitment & Staffing Enquiries"
        description="Get in touch with Sichara for Permanent, Temporary, Contract, or scale hiring enquiries, or reach our candidate support team."
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-deep sm:text-base">
              Contact Us
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold text-brand-forest sm:text-5xl">
              Speak with the Sichara team
            </h1>
            <p className="mt-3 text-base leading-relaxed text-brand-forest/80 sm:text-lg">
              Choose Employer or Candidate below to pre-select your enquiry type. Every message goes directly to our team and stays confidential.
            </p>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Contact details & Google Map */}
            <aside className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl box-surface p-6 shadow-soft backdrop-blur-sm sm:p-8">
                <h2 className="font-heading text-xl font-bold text-brand-forest">
                  Sichara — Recruitment & Staffing Services
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-brand-forest/85">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-brand-forest">Phone</p>
                      <a
                        href="tel:+918688063340"
                        className="hover:text-brand-deep hover:underline"
                      >
                        +91 86880 63340
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-brand-forest">Email</p>
                      <a
                        href="mailto:info@sichara.org"
                        className="hover:text-brand-deep hover:underline"
                      >
                        info@sichara.org
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-brand-forest">WhatsApp</p>
                      <a
                        href="https://wa.me/918688063340"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brand-deep hover:underline"
                      >
                        +91 86880 63340
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-brand-forest">Registered Address</p>
                      <p>{OFFICE_ADDRESS}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 border-t border-brand-mint pt-5">
                  <Link
                    to="/terms"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>View Terms & Conditions & PDF</span>
                  </Link>
                </div>
              </div>

              {/* Embedded Google Map for Registered Address */}
              <div className="overflow-hidden rounded-2xl box-surface p-2.5 shadow-soft">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-brand-mint">
                  <iframe
                    title="Sichara Registered Office Location Map"
                    src={MAPS_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-2 pt-2.5 pb-1 text-xs text-brand-forest/80">
                  <span className="truncate font-medium">
                    Balanagar, Hyderabad - 500 037
                  </span>
                  <a
                    href={MAPS_DIRECT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-deep hover:text-brand-forest hover:underline"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Right column: Employer / Candidate Toggle + Form */}
            <div className="lg:col-span-7">
              <div
                role="group"
                aria-label="Select enquiry type"
                className="mb-4 grid grid-cols-2 gap-2 rounded-xl box-surface p-1.5 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setAudience('hiring')}
                  aria-pressed={audience === 'hiring'}
                  className={`min-h-[44px] rounded-lg px-4 py-2 font-heading text-sm font-semibold transition-colors ${
                    audience === 'hiring'
                      ? 'bg-brand-deep text-white'
                      : 'text-brand-forest hover:bg-brand-mint-soft'
                  }`}
                >
                  Employer Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => setAudience('job')}
                  aria-pressed={audience === 'job'}
                  className={`min-h-[44px] rounded-lg px-4 py-2 font-heading text-sm font-semibold transition-colors ${
                    audience === 'job'
                      ? 'bg-brand-deep text-white'
                      : 'text-brand-forest hover:bg-brand-mint-soft'
                  }`}
                >
                  Candidate Enquiry
                </button>
              </div>

              <HomeEnquiryForm selectedLookingFor={audience} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
