import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, ShieldCheck, Users } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import WorkplacePhoto from '../components/WorkplacePhoto';

const CORE_SERVICES_LIST = [
  'Permanent recruitment',
  'Contract staffing',
  'IT and Non-IT recruitment',
  'Executive search',
  'Candidate sourcing and screening',
  'Recruitment consulting',
  'Workforce hiring solutions',
];

const SCREENING_STEPS = [
  {
    step: '01',
    title: 'Brief & requirement alignment',
    description:
      'We gather accurate role descriptions, compensation ranges, work conditions, and start dates directly from the employer.',
  },
  {
    step: '02',
    title: 'Direct sourcing & accuracy checks',
    description:
      'Candidates share their qualifications, work history, skills, and notice period. Under Section 4 of our Terms, candidates remain responsible for accuracy.',
  },
  {
    step: '03',
    title: 'Structured screening conversation',
    description:
      'Every shortlisted profile undergoes a human screening call focused on practical experience, communication, and role alignment.',
  },
  {
    step: '04',
    title: 'Confidential presentation & feedback',
    description:
      'Profiles are shared solely for legitimate recruitment purposes and handled under strict confidentiality and applicable Indian data protection laws.',
  },
];

const VALUES = [
  {
    title: 'Honest communication',
    description:
      'Clear job expectations for candidates, realistic timelines for employers, and direct updates throughout the interview process.',
  },
  {
    title: 'Respect for privacy',
    description:
      'Candidate profiles, salary data, and employer hiring briefs are kept strictly confidential and never shared with unauthorized third parties.',
  },
  {
    title: 'Written clarity',
    description:
      'Fees, payment timelines, applicable Indian taxes, and any replacement policies are mutually agreed in writing before work starts.',
  },
  {
    title: 'Zero fees for job seekers',
    description:
      'Sichara does not charge candidates any registration, resume, or placement fee. Engagements are funded exclusively by hiring employers.',
  },
];

const TEAM_PLACEHOLDERS = [
  { name: '[Founder / Managing Director Name]', role: '[Designation]' },
  { name: '[Head of Talent Acquisition Name]', role: '[Designation]' },
  { name: '[Operations & Compliance Lead Name]', role: '[Designation]' },
];

const MILESTONES_PLACEHOLDERS = [
  { label: '[Year Founded]', text: 'Sichara established in India to provide structured recruitment and staffing services.' },
  { label: '[Milestone / Expansion]', text: '[Brief note on IT, Non-IT, and contract staffing expansion.]' },
  { label: '[Current Reach]', text: '[Number of hiring hubs and cities supported across India.]' },
];

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Sichara | Recruitment & Staffing in India"
        description="Learn about Sichara's story, recruitment services across India, candidate screening process, values, and commitment under our Terms & Conditions."
      />

      {/* Hero */}
      <section className="bg-brand-forest py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-leaf">
                About Sichara
              </p>
              <h1 className="mt-3 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">
                Recruitment and staffing built on clarity and accountability
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-mint sm:text-lg">
                Sichara is a recruitment and staffing services company based in India, providing talent acquisition and workforce hiring solutions to businesses and organisationsâ€”grounded in transparent, written terms.
              </p>
            </div>
            <div className="lg:col-span-5">
              <WorkplacePhoto
                src="/images/hero-indian-office.jpg"
                alt="Sichara team collaborating around talent requirements in a bright Indian office"
                aspectClass="aspect-[4/3]"
                className="shadow-soft"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story + Services Scope (Section 1 of Terms) */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl box-surface p-6 shadow-sm backdrop-blur-sm sm:p-10 lg:col-span-7">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                Company Story, Mission & Vision
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-3xl">
                Helping teams grow without unnecessary friction
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-forest/85">
                [Company founding story â€” add verified background on how Sichara began, the hiring challenges it set out to solve, and the industries it focuses on across India.]
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-brand-mint bg-brand-mint-soft/50 p-5">
                  <h3 className="font-heading text-lg font-bold text-brand-forest">Mission</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-forest/80">
                    Connect businesses with qualified talent through careful sourcing, human screening, and honest communication while respecting confidentiality and Indian law.
                  </p>
                </div>
                <div className="rounded-xl border border-brand-mint bg-brand-mint-soft/50 p-5">
                  <h3 className="font-heading text-lg font-bold text-brand-forest">Vision</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-forest/80">
                    Be a dependable recruitment partner across India where employers receive focused shortlists and candidates are treated fairly at every step.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl box-surface p-6 shadow-sm backdrop-blur-sm sm:p-10 lg:col-span-5">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
                Scope under Terms (Section 1)
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest">
                What we deliver
              </h2>
              <ul className="mt-5 space-y-3">
                {CORE_SERVICES_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-brand-forest/85">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/employers"
                className="mt-6 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-deep hover:text-brand-forest hover:underline"
              >
                <span>Explore Employer Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
              Our values
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
              Standards reflected in our Terms & Conditions
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-xl box-surface p-6 shadow-sm backdrop-blur-sm"
              >
                <ShieldCheck className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-lg font-bold text-brand-forest">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-forest/80">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Screen Candidates */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">
              Screening process
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-brand-forest sm:text-4xl">
              How we screen candidates
            </h2>
          </div>

          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SCREENING_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-xl box-surface p-6 shadow-sm backdrop-blur-sm"
              >
                <span className="font-heading text-2xl font-bold text-brand-primary">
                  {item.step}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-brand-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-forest/80">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership, Milestones & Locations (Transparent Placeholders) */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl box-surface p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2 text-brand-deep">
                <Users className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-bold text-brand-forest">
                  Leadership & Team
                </h2>
              </div>
              <p className="mt-2 text-xs text-brand-forest/65">
                [Placeholder team profiles â€” replace with approved team names and roles]
              </p>
              <div className="mt-6 space-y-4">
                {TEAM_PLACEHOLDERS.map((person) => (
                  <div
                    key={person.name}
                    className="rounded-xl border border-brand-mint bg-brand-mint-soft/45 p-4"
                  >
                    <p className="font-heading text-base font-bold text-brand-forest">
                      {person.name}
                    </p>
                    <p className="text-sm text-brand-forest/75">{person.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl box-surface p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2 text-brand-deep">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-bold text-brand-forest">
                  Milestones & Locations
                </h2>
              </div>
              <ul className="mt-5 space-y-4">
                {MILESTONES_PLACEHOLDERS.map((m) => (
                  <li key={m.label} className="border-l-2 border-brand-primary pl-4">
                    <p className="font-heading text-sm font-bold text-brand-deep">{m.label}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-brand-forest/80">
                      {m.text}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl border border-brand-mint bg-brand-mint-soft/50 p-4 text-sm text-brand-forest/85">
                <p className="font-semibold text-brand-forest">Registered Office</p>
                <p className="mt-1">[Company Registered Address â€” City, State, India]</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
