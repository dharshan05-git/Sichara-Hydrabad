export const SOCIAL_PROOF_METRICS = [
  {
    value: '[Number of placements]',
    label: 'Roles closed across IT & Non-IT',
  },
  {
    value: '[Active employer partners]',
    label: 'Businesses supported in India',
  },
  {
    value: '[Typical shortlist window]',
    label: 'Agreed upfront per role brief',
  },
  {
    value: '[Cities covered]',
    label: 'Metro hubs & regional locations',
  },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    quote:
      '[Testimonial Quote — Employer partner describing the time saved, shortlist relevance, and smooth coordination during a permanent or contract hire.]',
    person: '[Client Representative Name]',
    role: '[Role / Title, Client Company]',
    tag: 'Employer Result',
  },
  {
    quote:
      '[Testimonial Quote — Placed candidate describing honest role details, timely interview feedback, and zero-fee hiring support.]',
    person: '[Candidate Name]',
    role: '[Placed Role, City]',
    tag: 'Candidate Result',
  },
];

export const PROBLEM_POINTS = [
  {
    title: 'Keyword-stuffed resumes & skill gaps',
    line1: 'Unscreened CVs hide actual skills, notice periods, and job readiness.',
    line2: 'HR teams lose weeks interviewing mismatches instead of building teams.',
    line3: 'Accurate role briefs and real screening stop wasted rounds early.',
  },
  {
    title: 'Offer dropouts & 60–90 day ghosting',
    line1: 'Slow hiring loops and unclear CTC vs. in-hand pay trigger last-minute rejections.',
    line2: 'Projects stall on Day 1 while your current staff absorbs extra workload.',
    line3: 'Prompt interviews and transparent pay terms keep offers intact.',
  },
  {
    title: '50 interviews for a single vacancy',
    line1: 'For 1 vacancy, HR teams often end up taking 50 interviews from unvetted portals.',
    line2: 'Hiring managers burn weeks on repeat calls while good candidates drop off waiting.',
    line3: 'Pre-screened shortlists and timely feedback cut interview noise for both sides.',
  },
];

export const CORE_SOLUTION_FEATURES = [
  {
    id: 'permanent',
    badge: 'Core Hiring',
    title: 'Permanent Hiring',
    feature: 'Direct full-time recruitment across IT, Non-IT, and leadership roles.',
    benefit: 'Build long-term team stability without months of repetitive screening.',
    image: '/images/hero-indian-office.jpg',
    imageAlt: 'Indian hiring lead and manager reviewing permanent role candidates',
    to: '/employers/permanent',
  },
  {
    id: 'temporary',
    badge: 'Rapid Cover',
    title: 'Temporary Staffing',
    feature: 'Pre-screened staff deployed for seasonal surges, audits, or leave cover.',
    benefit: 'Keep daily operations moving without locking in permanent headcount.',
    image: '/images/candidate-growth-india.jpg',
    imageAlt: 'Indian operations coordinator preparing onboarding notes with a colleague',
    to: '/employers/temporary',
  },
  {
    id: 'contract',
    badge: 'Project Focus',
    title: 'Contract Staffing',
    feature: 'Domain specialists engaged for fixed 3–18 month delivery milestones.',
    benefit: 'Bring in scarce skills quickly with clear written contract terms.',
    image: '/images/scale-team-india.jpg',
    imageAlt: 'Indian engineering specialists collaborating on a fixed-term project',
    to: '/employers/contract',
  },
];

export const SCALE_HIRING_TABS = [
  {
    id: 'project',
    label: 'Project-Based Staffing',
    headline: 'Launch a coordinated multi-role team on schedule',
    benefit: 'Avoid staggered starts and fragmented vendor follow-ups.',
    description:
      'When a client mandate or internal rollout needs multiple roles to start together, we map skills, schedule interviews in batches, and track onboarding as one programme.',
    highlights: [
      'Single point of coordination across interdependent roles',
      'Aligned interview batches and start-date tracking',
      'Flexible ramp-down or permanent transition per agreement',
    ],
    idealFor: 'Plant expansions, IT migrations, regional launches, and R&D pilots',
    image: '/images/scale-team-india.jpg',
    imageAlt: 'Indian engineers and operations leads collaborating during a project stand-up',
    to: '/employers/project-based-staffing',
  },
  {
    id: 'volume',
    label: 'Volume / Bulk Hiring',
    headline: 'Fill high-volume cohorts without dropping standards',
    benefit: 'Keep shift coverage steady while filtering for real job readiness.',
    description:
      'From multi-city field sales teams to customer support cohorts and warehouse staff, we run structured hiring drives that verify location, shift fit, and communication upfront.',
    highlights: [
      'Baseline aptitude, shift, and communication screening',
      'Coordinated city-wise interview drives and tracking',
      'Joining follow-through to reduce last-minute drop-offs',
    ],
    idealFor: 'Operations hubs, retail chains, logistics networks, and BFSI field teams',
    image: '/images/hero-indian-office.jpg',
    imageAlt: 'Indian hiring coordinators reviewing candidate pipelines together at a bright desk',
    to: '/employers/volume-bulk-hiring',
  },
  {
    id: 'campus',
    label: 'Campus and Fresher Hiring',
    headline: 'Build early-career pipelines from colleges across India',
    benefit: 'Start trainee batches on time with candidates who actually know the role.',
    description:
      'We coordinate college outreach, clear pre-placement briefings, and baseline assessments so your graduate training programmes attract curious, well-informed freshers.',
    highlights: [
      'Campus scheduling, pre-placement talks, and screening tests',
      'Transparent disclosure of stipends, CTC, and location',
      'Zero placement or registration fees ever charged to students',
    ],
    idealFor: 'Graduate trainee cohorts, management trainees, and junior tech academies',
    image: '/images/candidate-growth-india.jpg',
    imageAlt: 'Young Indian professional reviewing career notes with a mentor in a sunlit office',
    to: '/employers/campus-fresher-hiring',
  },
  {
    id: 'global',
    label: 'Global and Offshore Hiring',
    headline: 'Build dependable India-based teams for global operations',
    benefit: 'Hire across Indian metros with clear local laws and time-zone fit.',
    description:
      'For international organisations establishing capability centres or remote pods in India, we provide local sourcing, structured screening, and hiring consulting under Indian law.',
    highlights: [
      'Sourcing across Bengaluru, Hyderabad, Pune, NCR, Chennai, and remote pools',
      'Time-zone overlap planning and cross-border scheduling',
      'Confidentiality and data handling under applicable Indian laws',
    ],
    idealFor: 'Global Capability Centres (GCCs), distributed product squads, and shared services',
    image: '/images/scale-team-india.jpg',
    imageAlt: 'Cross-functional Indian team collaborating in a glass-walled office space',
    to: '/employers/global-offshore-hiring',
  },
];

export const HIRING_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share the real brief',
    description:
      'Tell us your role, skills, budget, location, and timeline. Fees and terms are agreed in writing before search begins.',
    image: '/images/hero-indian-office.jpg',
    imageAlt: 'Hiring manager and Sichara consultant reviewing a role brief in an Indian office',
  },
  {
    step: '02',
    title: 'Human screening',
    description:
      'We speak directly with applicants to check practical experience, shift or hybrid fit, and honest notice-period status.',
    image: '/images/scale-team-india.jpg',
    imageAlt: 'Sichara recruitment team evaluating candidate profiles in an Indian workspace',
  },
  {
    step: '03',
    title: 'Focused shortlists',
    description:
      'Review concise screening notes alongside vetted profiles, with interviews coordinated and feedback shared promptly.',
    image: '/images/candidate-growth-india.jpg',
    imageAlt: 'Shortlisted Indian professionals preparing for client interviews',
  },
  {
    step: '04',
    title: 'Offer & onboarding',
    description:
      'We keep communication open through offer decisions and joining checks, keeping personal and business data confidential.',
    image: '/images/onboarding-india.jpg',
    imageAlt: 'Indian engineering professionals collaborating on the floor after onboarding',
  },
];

export const HOME_FAQS = [
  {
    question: 'What is the difference between Temporary and Contract staffing?',
    answer:
      'Temporary staffing covers short-term gaps such as seasonal peaks or leave cover, usually for a few weeks to 6 months. Contract staffing brings in specialist skills for defined projects, typically 3 to 18 months, with transition options agreed in writing.',
  },
  {
    question: 'Do job seekers pay any fee to Sichara?',
    answer:
      'Never. Sichara does not charge candidates any registration, resume, or placement fee. Our services are funded exclusively by hiring employers under mutually agreed contracts.',
  },
  {
    question: 'How are recruitment fees and replacement policies handled?',
    answer:
      'Fees, payment timelines, applicable Indian taxes, and any replacement guarantee are communicated and mutually agreed in writing inside the individual client service agreement before work begins.',
  },
  {
    question: 'Does Sichara guarantee vacancy closure or offer acceptance?',
    answer:
      'In line with Sections 2 and 9 of our Terms & Conditions, Sichara makes reasonable efforts to source and screen suitable candidates, but final hiring decisions remain with the employer and we do not guarantee closure, offer acceptance, or continued tenure.',
  },
  {
    question: 'How do you protect candidate resumes and employer data?',
    answer:
      'Both parties maintain confidentiality of business data, candidate profiles, salary information, and hiring requirements. Resumes submitted on our site are routed privately to our recruitment team and never published in our public job board table.',
  },
  {
    question: 'Can we convert a contract hire into a permanent employee later?',
    answer:
      'Yes, where agreed in writing within the client engagement contract. Many teams start on a project contract and transition specialists onto permanent payroll when the role becomes long term.',
  },
];
