export const EMPLOYER_TERMS_PILLARS = [
  {
    clause: 'Section 2 & 9',
    title: 'Reasonable efforts, no guaranteed outcomes',
    description:
      'Sichara identifies, sources, screens, and presents suitable candidates based on your requirements. Final hiring decisions remain with the employer, and we do not guarantee closure of every vacancy, offer acceptance, or ongoing performance.',
  },
  {
    clause: 'Section 3',
    title: 'Employer responsibilities',
    description:
      'Employers agree to provide accurate job descriptions, share role and compensation details, review profiles and conduct interviews promptly, protect candidate confidentiality, use profiles solely for legitimate hiring, and update Sichara on selection decisions.',
  },
  {
    clause: 'Section 5',
    title: 'Fees, timelines, and Indian taxes',
    description:
      'Recruitment fees are communicated and mutually agreed in writing before work begins. Payment schedules, additional services, applicable Indian taxes, and late payment terms are governed by the signed service agreement or proposal.',
  },
  {
    clause: 'Section 6',
    title: 'Written replacement policy only',
    description:
      'A candidate replacement guarantee applies only where expressly agreed in writing between Sichara and the employer. Eligibility periods, exclusions, and limits are set out in each individual client agreement.',
  },
  {
    clause: 'Section 7 & 8',
    title: 'Confidentiality and data protection',
    description:
      'Both parties keep business data, candidate profiles, salary details, and hiring requirements confidential unless disclosure is legally required. Personal information is handled in accordance with applicable Indian data protection laws and our Privacy Policy.',
  },
  {
    clause: 'Section 11 & 12',
    title: 'Liability and termination',
    description:
      'To the extent permitted by law, Sichara is not liable for indirect or consequential losses from hiring delays, candidate decisions, or inaccurate information supplied by either party. Either party may terminate per the service agreement.',
  },
];

export const EMPLOYER_SERVICES = [
  {
    slug: 'permanent',
    group: 'Hiring types',
    formValue: 'Permanent',
    navLabel: 'Permanent',
    title: 'Permanent Hiring',
    headline: 'Direct full-time recruitment for roles that anchor your team',
    shortDescription: 'Full-time hires for long-term team growth.',
    overview:
      'Under Section 1 of our Terms & Conditions, Sichara provides permanent recruitment across IT and Non-IT functions, executive search, and specialist roles in India. We align on your hiring brief, source and screen candidates, and coordinate interviews so your team makes informed long-term hiring decisions.',
    image: '/images/hero-indian-office.jpg',
    imageAlt: 'Indian hiring lead and manager discussing permanent role requirements in an office',
    facts: [
      { label: 'Employment type', value: 'Full-time, direct hire' },
      { label: 'Payroll managed by', value: 'Employer (client payroll)' },
      { label: 'Typical duration', value: 'Ongoing permanent employment' },
      { label: 'Coverage', value: 'IT, Non-IT, and executive roles' },
    ],
    included: [
      'Role briefing covering skills, reporting lines, compensation, and work conditions',
      'Targeted candidate sourcing and structured screening conversations',
      'Shortlist presentation with concise notes on experience and notice period',
      'Interview scheduling and candidate-employer feedback coordination',
      'Offer coordination and communication through to joining confirmation',
    ],
    idealFor: [
      'Core engineering, product, finance, HR, and operations positions',
      'Department leads, plant managers, and executive search mandates',
      'Steady-state teams where institutional knowledge grows over years',
    ],
    termsNotes: [
      {
        heading: 'Fee & payment model (Section 5)',
        body: 'Permanent recruitment fees and payment timelines are agreed mutually in writing before search kickoff. Applicable taxes are charged as per Indian law.',
      },
      {
        heading: 'Replacement policy (Section 6)',
        body: 'Any replacement guarantee for a permanent hire applies strictly where agreed in writing in the individual client agreement, including eligibility and exclusions.',
      },
      {
        heading: 'Hiring decisions & accuracy (Sections 3, 4 & 9)',
        body: 'Employers must supply accurate job descriptions and inform Sichara of selection decisions. Final hiring decisions remain the employer’s responsibility; Sichara cannot guarantee offer acceptance or continued tenure.',
      },
    ],
  },
  {
    slug: 'temporary',
    group: 'Hiring types',
    formValue: 'Temporary',
    navLabel: 'Temporary',
    title: 'Temporary Staffing',
    headline: 'Timely staffing support for seasonal peaks and short-term cover',
    shortDescription: 'Short-term support for seasonal or cover needs.',
    overview:
      'When workload spikes unexpectedly or a team member takes extended leave, temporary staffing keeps daily operations steady without committing permanent headcount. Sichara sources, screens, and coordinates short-term workforce placements in line with your agreed service proposal.',
    image: '/images/scale-team-india.jpg',
    imageAlt: 'Indian operations and support professionals coordinating daily tasks',
    facts: [
      { label: 'Employment type', value: 'Fixed short-term assignment' },
      { label: 'Payroll managed by', value: 'As agreed (Sichara or client)' },
      { label: 'Typical duration', value: 'Weeks to 6 months (extendable)' },
      { label: 'Best suited for', value: 'Seasonal surges and leave cover' },
    ],
    included: [
      'Fast sourcing from active, pre-screened talent pools for operational and support roles',
      'Shift, location, and joining-readiness verification prior to shortlist',
      'Clear documentation of assignment duration, work conditions, and pay structure',
      'Single coordinator to manage extensions, attendance follow-ups, or handovers',
    ],
    idealFor: [
      'Festive retail peaks, warehouse dispatches, and logistics surges',
      'Audit seasons, data-migration spikes, and year-end finance close',
      'Maternity, medical, or sabbatical leave coverage across offices and plants',
    ],
    termsNotes: [
      {
        heading: 'Scope & service agreement (Sections 2 & 5)',
        body: 'Exact billing rates, statutory payroll terms, and applicable Indian taxes are specified in your service agreement or proposal before deployment.',
      },
      {
        heading: 'Workplace details & confidentiality (Sections 3 & 7)',
        body: 'Employers must clearly state shift timings, workplace conditions, and safety requirements up front. Both parties keep personal and business data strictly confidential.',
      },
      {
        heading: 'No guarantee of continuity (Sections 9 & 12)',
        body: 'Assignment outcomes and day-to-day performance remain subject to workplace supervision. Either party may conclude an assignment per the signed agreement.',
      },
    ],
  },
  {
    slug: 'contract',
    group: 'Hiring types',
    formValue: 'Contract',
    navLabel: 'Contract',
    title: 'Contract Staffing',
    headline: 'Experienced domain specialists for defined project timelines',
    shortDescription: 'Skilled specialists for defined project timelines.',
    overview:
      'Sichara offers contract staffing under Section 1 of our Terms & Conditions for businesses executing fixed-term initiatives across IT, engineering, compliance, life sciences, and shared services. Engage specialists for a defined milestone window with clear terms agreed upfront.',
    image: '/images/scale-team-india.jpg',
    imageAlt: 'Indian engineering specialists collaborating on a fixed-term project',
    facts: [
      { label: 'Employment type', value: 'Fixed-term contract engagement' },
      { label: 'Payroll managed by', value: 'As defined in client agreement' },
      { label: 'Typical duration', value: '3 to 18 months (milestone-based)' },
      { label: 'Transition option', value: 'Contract-to-hire if mutually agreed' },
    ],
    included: [
      'Specialist sourcing aligned to technical stack, certifications, or domain tools',
      'Structured screening on project deliverables, availability, and contract readiness',
      'Transparent agreement covering contract duration, billing schedule, and notice terms',
      'Periodic check-ins and coordinated extension or transition planning',
    ],
    idealFor: [
      'ERP implementations, cloud migrations, and application modernisation sprints',
      'Clinical trial studies, plant HR compliance rollouts, and audit engagements',
      'Testing new business capabilities before approving permanent headcount',
    ],
    termsNotes: [
      {
        heading: 'Commercial terms & taxes (Section 5)',
        body: 'Contract staffing fees, monthly billing cycles, additional service charges, and late payment terms are governed strictly by the mutually agreed contract, plus applicable Indian taxes.',
      },
      {
        heading: 'Candidate information & liability (Sections 4 & 11)',
        body: 'Candidates are responsible for providing accurate qualifications and work history. Sichara is not liable for false or misleading information submitted by candidates or indirect project losses.',
      },
      {
        heading: 'Replacement & conversion (Section 6)',
        body: 'Any contractor replacement terms or permanent conversion fees apply only where expressly agreed in writing within your client agreement.',
      },
    ],
  },
  {
    slug: 'project-based-staffing',
    group: 'Scale and project hiring',
    formValue: 'Project-Based Staffing',
    navLabel: 'Project-Based Staffing',
    title: 'Project-Based Staffing',
    headline: 'Assemble a coordinated multi-role team around your delivery calendar',
    shortDescription: 'Dedicated squads built around milestone deliverables.',
    overview:
      'When a new plant unit, client delivery mandate, or internal transformation requires several roles to start together, Sichara coordinates sourcing, screening, and interview scheduling as one structured workforce hiring programme.',
    image: '/images/scale-team-india.jpg',
    imageAlt: 'Cross-functional Indian team reviewing milestone deliverables together',
    facts: [
      { label: 'Structure', value: 'Multi-role project cohort' },
      { label: 'Hiring mix', value: 'Permanent, contract, or blended' },
      { label: 'Coordination', value: 'Single Sichara point of contact' },
      { label: 'Ramp flexibility', value: 'Defined per project proposal' },
    ],
    included: [
      'Intake planning mapped to your milestone calendar and role dependencies',
      'Parallel sourcing across interdependent IT and Non-IT skill sets',
      'Batch interview coordination to keep hiring manager calendars focused',
      'Clear tracking of shortlist status, offers, and onboarding readiness',
    ],
    idealFor: [
      'New manufacturing unit launches and regional office openings',
      'Multi-stream software delivery and platform migration mandates',
      'Time-bound R&D pilots and shared-services transitions',
    ],
    termsNotes: [
      {
        heading: 'Agreed scope & prompt reviews (Sections 2 & 3)',
        body: 'Project staffing outcomes depend on accurate role briefs and prompt interview feedback from the employer team. We commit reasonable efforts rather than guaranteed closure dates.',
      },
      {
        heading: 'Additional services & billing (Section 5)',
        body: 'Dedicated coordination or custom screening stages outside standard recruitment scope may attract additional charges as set out in your signed proposal.',
      },
      {
        heading: 'Confidentiality & IP (Sections 7 & 10)',
        body: 'Project roadmaps, rate cards, and candidate files remain confidential between both parties; website materials and Sichara assets remain protected intellectual property.',
      },
    ],
  },
  {
    slug: 'volume-bulk-hiring',
    group: 'Scale and project hiring',
    formValue: 'Volume / Bulk Hiring',
    navLabel: 'Volume / Bulk Hiring',
    title: 'Volume / Bulk Hiring',
    headline: 'Structured high-volume hiring drives across cities and shifts',
    shortDescription: 'High-speed hiring drives across cities and shifts.',
    overview:
      'Filling dozens of customer operations, field sales, retail, or shop-floor openings calls for repeatability without losing basic screening quality. Sichara organises city-wise sourcing and structured interview drives tailored to your hiring requirements.',
    image: '/images/hero-indian-office.jpg',
    imageAlt: 'Indian hiring coordinators planning multi-city recruitment drives',
    facts: [
      { label: 'Structure', value: 'Cohort & multi-city hiring drives' },
      { label: 'Hiring mix', value: 'Temporary, contract, or permanent' },
      { label: 'Screening', value: 'Role-specific readiness checks' },
      { label: 'Reporting', value: 'Regular shortlist & offer status' },
    ],
    included: [
      'City-wise sourcing plans matching shift schedules and compensation bands',
      'Baseline communication, aptitude, and role-readiness screening',
      'Coordinated interview drive logistics and candidate attendance reminders',
      'Selection reporting and documentation follow-through ahead of joining',
    ],
    idealFor: [
      'Customer support centres, BPO pods, and back-office hubs',
      'Retail store rollouts, last-mile logistics, and warehouse operations',
      'BFSI field sales teams and regional service networks',
    ],
    termsNotes: [
      {
        heading: 'Accurate role & shift terms (Section 3)',
        body: 'For bulk drives, employers must confirm exact job locations, shift timings, compensation components, and employment conditions upfront so candidates receive accurate briefs.',
      },
      {
        heading: 'No guarantee of acceptance or retention (Section 9)',
        body: 'While Sichara conducts candidate follow-ups to support smooth joining, we do not guarantee offer acceptance, full drive closure, or continued employment of selected hires.',
      },
      {
        heading: 'Responsible data use (Sections 7 & 8)',
        body: 'Candidate data shared during bulk drives may only be used for legitimate recruitment purposes and must be safeguarded against unauthorized access or misuse.',
      },
    ],
  },
  {
    slug: 'campus-fresher-hiring',
    group: 'Scale and project hiring',
    formValue: 'Campus and Fresher Hiring',
    navLabel: 'Campus and Fresher Hiring',
    title: 'Campus and Fresher Hiring',
    headline: 'Structured graduate hiring from colleges across India',
    shortDescription: 'Structured graduate programmes from colleges across India.',
    overview:
      'Build early-career pipelines through organised campus and fresher hiring programmes. Sichara coordinates college outreach, pre-placement communication, baseline screening, and offer follow-through so your training cohorts start on schedule.',
    image: '/images/candidate-growth-india.jpg',
    imageAlt: 'Young Indian graduate speaking with a mentor in a bright modern workplace',
    facts: [
      { label: 'Audience', value: 'Graduates & early-career talent (0–2 yrs)' },
      { label: 'Coverage', value: 'Colleges & graduate pools across India' },
      { label: 'Hiring mix', value: 'Trainee, permanent, or contract' },
      { label: 'Candidate fees', value: 'Zero fees ever charged to students' },
    ],
    included: [
      'Campus outreach scheduling and clear pre-placement role briefings',
      'Initial screening focused on communication and practical fundamentals',
      'Coordinated assessment and interview rounds with your hiring panel',
      'Candidate updates and offer-status communication through joining',
    ],
    idealFor: [
      'Graduate Engineer Trainee (GET) and junior software academies',
      'Management trainee cohorts across operations, sales, and finance',
      'Early-career customer support and laboratory associate programmes',
    ],
    termsNotes: [
      {
        heading: 'Zero fees & fair data handling (Sections 4 & 8)',
        body: 'Sichara never charges students or freshers any fee. Personal details such as academic records and resumes are handled strictly for recruitment in accordance with Indian data protection laws.',
      },
      {
        heading: 'Transparent employment terms (Section 3)',
        body: 'Employers must clearly disclose training periods, stipend or CTC breakdowns, and role locations before campus offers are issued.',
      },
      {
        heading: 'Misuse & termination safeguard (Section 12)',
        body: 'Sichara reserves the right to suspend or discontinue services in cases of fraudulent information, misuse of candidate data, or violation of agreed terms.',
      },
    ],
  },
  {
    slug: 'global-offshore-hiring',
    group: 'Scale and project hiring',
    formValue: 'Global and Offshore Hiring',
    navLabel: 'Global and Offshore Hiring',
    title: 'Global and Offshore Hiring',
    headline: 'India-based talent acquisition for distributed and GCC teams',
    shortDescription: 'Cross-border remote teams and GCC build-outs.',
    overview:
      'For international organisations building remote squads, shared services, or Global Capability Centres (GCCs) in India, Sichara provides local sourcing, screening, and recruitment consulting grounded in India’s talent landscape and applicable Indian laws.',
    image: '/images/scale-team-india.jpg',
    imageAlt: 'Distributed Indian engineering team collaborating in a sunlit office',
    facts: [
      { label: 'Talent hubs', value: 'Major Indian metros & remote pools' },
      { label: 'Hiring mix', value: 'Permanent, contract, or consulting' },
      { label: 'Scope', value: 'Sourcing, screening & hiring consulting' },
      { label: 'Governing law', value: 'Laws of India (Section 15)' },
    ],
    included: [
      'Role-brief alignment covering time-zone overlap and remote collaboration needs',
      'Local candidate sourcing and screening across IT and Non-IT disciplines',
      'Cross-time-zone interview scheduling and clear candidate communication',
      'Recruitment consulting on hiring structure as defined in the client agreement',
    ],
    idealFor: [
      'Global Capability Centres (GCCs) establishing initial India teams',
      'Distributed engineering, QA, data, and product support squads',
      'Finance, compliance, and shared-services functions supporting global offices',
    ],
    termsNotes: [
      {
        heading: 'Governing law & taxes (Sections 5 & 15)',
        body: 'Engagements are governed by the laws of India, with disputes subject to the competent courts at [City, State, India], and applicable taxes charged as per Indian law.',
      },
      {
        heading: 'Data protection & confidentiality (Sections 7 & 8)',
        body: 'Candidate profiles and business information are protected under applicable Indian data protection laws and strict mutual confidentiality commitments.',
      },
      {
        heading: 'Scope & third-party platforms (Sections 2 & 13)',
        body: 'Any cross-border payroll, EOR, or third-party platform services are separately governed by mutually agreed contracts; Sichara is not responsible for third-party website policies.',
      },
    ],
  },
];

export const EMPLOYER_HIRING_GROUPS = [
  {
    id: 'hiring-types',
    eyebrow: 'Hiring types',
    title: 'Core engagement models',
    description:
      'Choose permanent recruitment for long-term roles, temporary staffing for short-term coverage, or contract staffing for defined project timelines.',
    items: EMPLOYER_SERVICES.filter((service) => service.group === 'Hiring types'),
  },
  {
    id: 'scale-project-hiring',
    eyebrow: 'Scale and project hiring',
    title: 'Multi-role drives and specialised programmes',
    description:
      'Structured sourcing and screening programmes built for project launches, bulk hiring, campus cohorts, and India-based global teams.',
    items: EMPLOYER_SERVICES.filter((service) => service.group === 'Scale and project hiring'),
  },
];
