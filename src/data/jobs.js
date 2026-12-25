/**
 * Centralized job listings data file.
 * Update, add, or archive roles in this single file; both Home (featured) and Jobs pages read from here.
 * Note: Company names and compensation figures use transparent placeholders where specific client info is withheld.
 */

export const JOB_TYPES = ['Permanent', 'Temporary', 'Contract'];

export const JOB_LISTINGS = [
  {
    id: 'sic-101',
    title: 'Senior Full-Stack Engineer (React & Node.js)',
    company: '[Client Name — FinTech Platform]',
    type: 'Permanent',
    location: 'Bengaluru, Karnataka',
    workMode: 'Hybrid',
    industry: 'Technology & SaaS',
    experience: '4–7 years',
    experienceBand: 'Mid-Senior (3–7 yrs)',
    compensation: '[Compensation Range — INR LPA]',
    postedLabel: 'Posted recently',
    featured: true,
    summary:
      'Build customer-facing lending workflows and partner APIs alongside a cross-functional product squad.',
    responsibilities: [
      'Design and ship accessible React interfaces with TypeScript and clean API contracts.',
      'Partner with product managers and QA leads during sprint planning and code reviews.',
      'Improve application observability, error handling, and frontend load performance.',
    ],
    requirements: [
      '4+ years of production experience with React, modern JavaScript/TypeScript, and Node.js.',
      'Familiarity with relational databases, REST/GraphQL APIs, and automated testing.',
      'Clear written communication and comfort collaborating in hybrid teams.',
    ],
  },
  {
    id: 'sic-102',
    title: 'Plant HR & Compliance Coordinator',
    company: '[Client Name — Automotive Components]',
    type: 'Contract',
    location: 'Pune, Maharashtra',
    workMode: 'On-site',
    industry: 'Manufacturing & Engineering',
    experience: '3–5 years',
    experienceBand: 'Mid-Senior (3–7 yrs)',
    compensation: '[Monthly Retainer — INR]',
    postedLabel: 'Posted recently',
    featured: true,
    summary:
      'Oversee shift onboarding, statutory muster rolls, and contractor compliance across two manufacturing units.',
    responsibilities: [
      'Coordinate weekly onboarding sessions for shop-floor technicians and apprentices.',
      'Maintain statutory registers, attendance logs, and safety induction records.',
      'Act as first point of contact for contractor queries and supervisor escalations.',
    ],
    requirements: [
      '3+ years in manufacturing HR operations or industrial labour compliance.',
      'Working knowledge of PF, ESIC, and state labour documentation.',
      'Fluency in English and Marathi or Hindi.',
    ],
  },
  {
    id: 'sic-103',
    title: 'Customer Operations Executive',
    company: '[Client Name — E-Commerce Logistics]',
    type: 'Temporary',
    location: 'Hyderabad, Telangana',
    workMode: 'On-site',
    industry: 'Logistics & Supply Chain',
    experience: '0–2 years',
    experienceBand: 'Entry Level (0–2 yrs)',
    compensation: '[Monthly Stipend / Salary — INR]',
    postedLabel: 'Posted recently',
    featured: true,
    summary:
      'Support peak-season order tracking, hub escalations, and merchant onboarding for a 6-month programme.',
    responsibilities: [
      'Resolve shipment exceptions and delivery slot changes with regional hub teams.',
      'Update daily dispatch dashboards and flag recurring SLA delays.',
      'Maintain polite, clear communication over phone and ticket queues.',
    ],
    requirements: [
      'Graduate in any discipline; 0–2 years in customer support or operations.',
      'Comfort with spreadsheets and ticketing tools.',
      'Willingness to work rotational day shifts during peak volume windows.',
    ],
  },
  {
    id: 'sic-104',
    title: 'Accounts Payable & GST Analyst',
    company: '[Client Name — Healthcare Network]',
    type: 'Permanent',
    location: 'Chennai, Tamil Nadu',
    workMode: 'On-site',
    industry: 'Healthcare & Life Sciences',
    experience: '2–4 years',
    experienceBand: 'Mid-Senior (3–7 yrs)',
    compensation: '[Compensation Range — INR LPA]',
    postedLabel: 'Posted recently',
    featured: false,
    summary:
      'Manage vendor invoice reconciliation, TDS checks, and monthly GST filing support for regional clinics.',
    responsibilities: [
      'Verify purchase orders, GRNs, and vendor tax invoices before payment runs.',
      'Prepare monthly GSTR-2B reconciliations and assist external audit teams.',
      'Streamline vendor query resolution with procurement leads.',
    ],
    requirements: [
      'B.Com / M.Com with 2–4 years in accounts payable and Indian GST compliance.',
      'Hands-on proficiency with Tally Prime or SAP FICO and Excel.',
    ],
  },
  {
    id: 'sic-105',
    title: 'Clinical Trial Data Associate',
    company: '[Client Name — BioPharma CRO]',
    type: 'Contract',
    location: 'Mumbai, Maharashtra',
    workMode: 'Hybrid',
    industry: 'Healthcare & Life Sciences',
    experience: '2–5 years',
    experienceBand: 'Mid-Senior (3–7 yrs)',
    compensation: '[Monthly Contract Rate — INR]',
    postedLabel: 'Posted recently',
    featured: false,
    summary:
      'Review electronic case report forms and maintain clean clinical trial datasets for an 11-month study.',
    responsibilities: [
      'Run data validation checks and track investigator query closures.',
      'Maintain study documentation in accordance with Good Clinical Practice (GCP).',
    ],
    requirements: [
      'Life sciences or pharmacy degree with 2+ years in clinical data management.',
      'Strong attention to detail and familiarity with EDC platforms.',
    ],
  },
  {
    id: 'sic-106',
    title: 'Inside Sales & Partner Associate',
    company: '[Client Name — B2B SaaS]',
    type: 'Permanent',
    location: 'Gurugram, Haryana',
    workMode: 'Hybrid',
    industry: 'Technology & SaaS',
    experience: '1–3 years',
    experienceBand: 'Entry Level (0–2 yrs)',
    compensation: '[Compensation Range — INR LPA]',
    postedLabel: 'Posted recently',
    featured: false,
    summary:
      'Qualify inbound SMB enquiries across India and run discovery calls for a growing workflow software team.',
    responsibilities: [
      'Respond promptly to inbound demo requests and document prospect needs.',
      'Schedule qualified product walkthroughs for account executives.',
    ],
    requirements: [
      '1–3 years in B2B inside sales or customer development.',
      'Structured communication skills in English and Hindi.',
    ],
  },
];
