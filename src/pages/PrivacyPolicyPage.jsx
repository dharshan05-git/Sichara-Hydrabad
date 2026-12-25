import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import SeoHead from '../components/SeoHead';

const PRIVACY_SECTIONS = [
  {
    number: '1',
    heading: 'Information We Collect',
    body: 'Consistent with Sections 4 and 8 of our Terms & Conditions, personal information collected through our website forms may include names, email addresses, phone numbers, resumes (PDF/DOCX), qualifications, work experience, skills, notice periods, preferred locations, and employer hiring requirements.',
  },
  {
    number: '2',
    heading: 'How We Use Personal Information',
    body: 'We collect and process candidate and employer details strictly for legitimate recruitment, candidate screening, client matching, enquiry responses, and contractual engagement communication. Candidate resumes are never published on our public job board.',
  },
  {
    number: '3',
    heading: 'Confidentiality & Data Sharing',
    body: 'As outlined in Section 7 of our Terms & Conditions, both Sichara and its clients agree to maintain the confidentiality of business information, candidate profiles, hiring requirements, and salary details. Personal data is not disclosed to unauthorized third parties without appropriate authorization, except where disclosure is legally required.',
  },
  {
    number: '4',
    heading: 'Data Protection & Security Measures',
    body: 'Sichara processes personal data in accordance with applicable Indian data protection laws and takes reasonable administrative and technical measures to protect information against unauthorized access, disclosure, or misuse. Private candidate resumes are routed directly to our recruitment team and kept separate from our public job listings table.',
  },
  {
    number: '5',
    heading: 'Accuracy & Candidate Responsibility',
    body: 'Candidates are responsible for submitting accurate details regarding qualifications, work experience, skills, and employment history. Employers are responsible for providing accurate job descriptions, compensation, and workplace terms.',
  },
  {
    number: '6',
    heading: 'Third-Party Websites',
    body: 'Our website may link to third-party websites or recruitment platforms. Sichara is not responsible for the content, privacy practices, or policies of external websites.',
  },
  {
    number: '7',
    heading: 'Policy Updates & Contact',
    body: 'Sichara may update this Privacy Policy periodically with an updated effective date. For questions about your personal information or to request an update or removal of your profile, please contact us using the details below.',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | SICHARA"
        description="How Sichara collects, uses, and protects candidate resumes and employer hiring information in line with applicable Indian data protection laws."
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl box-surface p-6 shadow-soft backdrop-blur-sm sm:p-10 lg:p-12">
            <div className="border-b border-brand-mint pb-6">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                SICHARA | RECRUITMENT & STAFFING
              </p>
              <h1 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
                Privacy Policy
              </h1>
              <p className="mt-2 text-sm text-brand-forest/70">Effective Date: [Insert Date]</p>
            </div>

            <div className="mt-8 space-y-7">
              {PRIVACY_SECTIONS.map((sec) => (
                <section key={sec.number}>
                  <h2 className="font-heading text-xl font-bold text-brand-forest sm:text-2xl">
                    {sec.number}. {sec.heading}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-brand-forest/85">{sec.body}</p>
                </section>
              ))}
            </div>

            <dl className="mt-8 space-y-2 rounded-xl border border-brand-mint bg-brand-mint-soft/50 p-5 text-base">
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-semibold text-brand-forest">Company Name:</dt>
                <dd className="text-brand-forest/85">Sichara</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-semibold text-brand-forest">Email:</dt>
                <dd className="text-brand-forest/85">[Official Business Email]</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-semibold text-brand-forest">Phone:</dt>
                <dd className="text-brand-forest/85">[Business Contact Number]</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <dt className="font-semibold text-brand-forest">Registered Address:</dt>
                <dd className="text-brand-forest/85">[Company Registered Address]</dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-brand-mint pt-6">
              <Link
                to="/terms"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Read Terms & Conditions</span>
              </Link>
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
