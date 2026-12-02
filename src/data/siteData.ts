export type PageSlug =
  | '/'
  | '/social-housing-associations/'
  | '/periodic-inspecting-and-testing/'
  | '/about/'
  | '/contact/';

export interface NavItem {
  label: string;
  path: PageSlug;
}

export interface PageMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  breadcrumbLabel: string;
}

export const COMPANY_INFO = {
  tradingName: 'Manchester Electrical',
  registeredName: 'Manchester Electrical & Co Ltd',
  companyNumber: '12340811',
  incorporationDate: '29 November 2019',
  tradingSince: '2014',
  sicCode: '43210 — Electrical installation',
  telephoneDisplay: '0161 732 7769',
  telephoneHref: 'tel:+441617327769',
  email: 'admin@manchesterelectrics.com',
  emailHref: 'mailto:admin@manchesterelectrics.com',
  addressLine1: 'Unit 14, Enterprise Trading Estate',
  addressLine2: 'Lees Street, Abbey Hey',
  city: 'Manchester',
  postcode: 'M18 8QU',
  fullAddress: 'Unit 14, Enterprise Trading Estate, Lees Street, Abbey Hey, Manchester, M18 8QU',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Unit+14+Enterprise+Trading+Estate+Lees+Street+Manchester+M18+8QU',
  serviceAreaSummary: 'Manchester, Greater Manchester and surrounding North West areas (nationwide for specialist 100A double-pole isolator programmes)',
  facebookUrl: 'https://www.facebook.com/manchesterelectrical',
  liveWebsiteUrl: 'https://manchesterelectrics.com/',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Social Housing', path: '/social-housing-associations/' },
  { label: 'Testing & Compliance', path: '/periodic-inspecting-and-testing/' },
  { label: 'About & Our Work', path: '/about/' },
  { label: 'Contact', path: '/contact/' },
];

export const PAGE_METADATA: Record<PageSlug, PageMeta> = {
  '/': {
    title: 'Electrical Contractors Manchester | Manchester Electrical',
    description:
      'Established Manchester electrical contractors delivering social housing electrical programmes, BS 7671 EICR testing, commercial installations and specialist isolator works across Greater Manchester.',
    ogTitle: 'Electrical Contractors Manchester | Manchester Electrical',
    ogDescription:
      'Social housing electrical programmes, periodic testing and certification, commercial installations and specialist 100A double-pole isolators across Greater Manchester.',
    breadcrumbLabel: 'Home',
  },
  '/social-housing-associations/': {
    title: 'Social Housing Electrical Contractors | Manchester Electrical',
    description:
      'NAPIT approved electrical contractor supporting housing associations and local authorities with EICR programmes, remedial works, electric radiator upgrades, ventilation and 100A double-pole isolators.',
    ogTitle: 'Social Housing Electrical Contractors | Manchester Electrical',
    ogDescription:
      'Audit-ready social housing electrical compliance, Epix job tracking, resident-focused delivery and specialist DNO cut-out isolator installations.',
    breadcrumbLabel: 'Social Housing',
  },
  '/periodic-inspecting-and-testing/': {
    title: 'EICR & Electrical Testing Manchester | Manchester Electrical',
    description:
      'BS 7671 electrical installation condition reports (EICRs), commercial periodic testing, landlord safety certificates, PAT testing and emergency lighting inspection across Greater Manchester.',
    ogTitle: 'EICR & Electrical Testing Manchester | Manchester Electrical',
    ogDescription:
      'NAPIT certified electrical testing, commercial inspections, remedial works and Epix digital certificate access for housing providers and commercial estates.',
    breadcrumbLabel: 'Electrical Testing & Compliance',
  },
  '/about/': {
    title: 'About & Our Work | Commercial Electrical Contractor Manchester',
    description:
      'Established in 2014, Manchester Electrical & Co Ltd delivers safety-led commercial, social housing and domestic electrical contracting from Abbey Hey, Manchester.',
    ogTitle: 'About & Our Work | Manchester Electrical',
    ogDescription:
      'Company profile, NAPIT and TrustMark credentials, verified social housing project experience, health and safety standards and governance policies.',
    breadcrumbLabel: 'About & Our Work',
  },
  '/contact/': {
    title: 'Contact & Project Enquiries | Manchester Electrical',
    description:
      'Discuss a commercial electrical contract, social housing EICR programme, ventilation upgrade or domestic installation with Manchester Electrical. Call 0161 732 7769.',
    ogTitle: 'Contact & Project Enquiries | Manchester Electrical',
    ogDescription:
      'Structured project and tender enquiry pathways for housing associations, commercial estates, landlords and homeowners across Greater Manchester.',
    breadcrumbLabel: 'Contact & Project Enquiries',
  },
};

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organisation?: string;
  context: string;
  highlight?: string;
}

export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'chris-topham-audit',
    quote:
      'Our external auditors have also recognised the high standards maintained, consistently ranking Manchester Electrical as our top-scoring contractor for three consecutive months since audits began. This achievement speaks volumes about the quality of service, expertise, and dedication of the entire team. We highly value this partnership and look forward to continuing our collaboration.',
    author: 'Chris Topham',
    role: 'Electrical Safety Manager',
    context: 'External audit feedback — three consecutive months as top-scoring contractor',
    highlight: 'Top-scoring contractor in external client audits for three consecutive months',
  },
  {
    id: 'adam-kidd-msv',
    quote:
      'From any queries to receiving certification the whole process was quick and easy as the portal they use Epix has jobs with all the relevant information regarding the whole process with photographic evidence and certification can be downloaded when we need it as they generally are available a few days, this makes getting all certification easy and convenient.',
    author: 'Adam Kidd',
    role: 'Electrical Qualifying Supervisor',
    organisation: 'MSV',
    context: 'Preferred electrical contractor for MSV — EICR programmes & Epix portal access',
  },
  {
    id: 'chris-rawcliffe-radiator',
    quote:
      'I am delighted with the choice of contractor in Manchester Electrical on the electric radiator upgrade project. Kev immediately immersed himself in the project and provided a very professional service with a very well qualified and experienced team.',
    author: 'Chris Rawcliffe',
    role: 'Planned Surveyor — Asset Management',
    context: 'Planned asset management — electric radiator upgrade project',
  },
];

export interface ServiceSolution {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string[];
  targetPath: PageSlug;
  anchor?: string;
  ctaLabel: string;
  featured?: boolean;
}

export const CORE_SERVICES: ServiceSolution[] = [
  {
    id: 'social-housing',
    number: '01',
    title: 'Social Housing Electrical Services',
    summary:
      'Planned and reactive electrical programmes for housing associations and local authorities, combining resident-aware coordination with transparent Epix job evidence.',
    details: [
      'Portfolio-wide EICR inspection cycles and C1/C2/FI remedial works',
      'Consumer unit upgrades, electric radiator replacements and communal lighting',
      'Audit-ready photographic records and downloadable certification via Epix',
    ],
    targetPath: '/social-housing-associations/',
    ctaLabel: 'Explore Social Housing Services',
    featured: true,
  },
  {
    id: 'testing-compliance',
    number: '02',
    title: 'Electrical Testing & Compliance',
    summary:
      'BS 7671 periodic inspections, commercial electrical testing, landlord safety checks, PAT testing and emergency lighting certification issued on NAPIT paperwork.',
    details: [
      'Electrical Installation Condition Reports (EICRs) and NAPIT 5-year periodic reports',
      'Commercial, industrial and HMO compliance testing schedules',
      'Emergency lighting inspection, PAT testing and visual safety inspections',
    ],
    targetPath: '/periodic-inspecting-and-testing/',
    ctaLabel: 'View Testing & Compliance',
    featured: true,
  },
  {
    id: 'double-pole-isolators',
    number: '03',
    title: '100A Double-Pole Isolators',
    summary:
      'Specialist DNO-authorised main cut-out removal and 100A double-pole isolator installations, with over 12,000 installations completed across 5+ years.',
    details: [
      'Wylex Standard Rec2, Rec2SPD (surge protection), Rec4 4-pole & Click DB750',
      'SIP-registered, individually authorised operatives with identifiable sealing equipment',
      'Specialist isolator installation service available nationwide across the UK',
    ],
    targetPath: '/periodic-inspecting-and-testing/',
    anchor: 'double-pole-isolators',
    ctaLabel: 'Inspect Isolator Specifications',
  },
  {
    id: 'ventilation',
    number: '04',
    title: 'Ventilation & Condensation Control',
    summary:
      'Targeted mechanical extraction and loft-mounted Positive Input Ventilation (PIV) installations designed to improve indoor air quality and help mitigate condensation.',
    details: [
      'Continuous and intermittent domestic extractor fan upgrades',
      'Loft-mounted Positive Input Ventilation (PIV) unit installations',
      'Integrated electrical supply, isolation and commissioning certification',
    ],
    targetPath: '/social-housing-associations/',
    anchor: 'ventilation',
    ctaLabel: 'See Ventilation Capabilities',
  },
  {
    id: 'commercial-industrial',
    number: '05',
    title: 'Commercial & Industrial Electrical',
    summary:
      'Reliable installations, distribution upgrades, containment, lighting and ongoing maintenance for commercial premises, offices and industrial units across Greater Manchester.',
    details: [
      'Three-phase distribution, power circuits and commercial lighting upgrades',
      'First and second fix electrical installations and structured containment',
      'Planned preventative maintenance and reactive fault diagnosis',
    ],
    targetPath: '/contact/',
    anchor: 'commercial',
    ctaLabel: 'Discuss Commercial Work',
  },
  {
    id: 'domestic',
    number: '06',
    title: 'Domestic Electrical Services',
    summary:
      'Trusted home electrical work delivered with tidy workmanship, clear upfront quotations and Part P Building Control compliance certification where applicable.',
    details: [
      'Full and partial property rewires, consumer unit upgrades and fault finding',
      'Additional sockets, light switches, indoor/outdoor lighting and smoke alarms',
      'EV charger installations and residential landlord safety certificates',
    ],
    targetPath: '/contact/',
    anchor: 'domestic',
    ctaLabel: 'Request Domestic Quotation',
  },
];

export interface AccreditationItem {
  code: string;
  name: string;
  detail: string;
}

export const ACCREDITATIONS: AccreditationItem[] = [
  {
    code: 'NAPIT',
    name: 'NAPIT Approved Contractor',
    detail: 'BS 7671 certified inspection reports, EICs and Part P Building Control notifications.',
  },
  {
    code: 'TRUSTMARK',
    name: 'TrustMark Registered Business',
    detail: 'Government-endorsed quality registration (Licence No. 1635451) across residential electrical work.',
  },
  {
    code: 'SIP / DNO',
    name: 'DNO Cut-Out & SIP Registered',
    detail: 'Individually authorised operatives for main cut-out removal with identifiable sealing equipment.',
  },
  {
    code: 'EPIX',
    name: 'Epix Digital Compliance Portal',
    detail: 'Real-time job tracking, staged photographic job evidence and downloadable certification.',
  },
];

export interface ProjectExperienceItem {
  id: string;
  category: string;
  title: string;
  clientType: string;
  scopeSummary: string;
  deliveryApproach: string;
  outcomeReference: string;
}

export const PROJECT_EXPERIENCE: ProjectExperienceItem[] = [
  {
    id: 'eicr-programme',
    category: 'Social Housing Compliance',
    title: 'Multi-Property EICR Inspection & Epix Certification',
    clientType: 'Housing Association (MSV)',
    scopeSummary:
      'Delivery of Electrical Installation Condition Reports and electrical works ranging from small repairs to large-scale housing programmes.',
    deliveryApproach:
      'Managed via Epix with resident appointment coordination, photographic job evidence and downloadable certification generally available within a few days.',
    outcomeReference:
      'Preferred electrical contractor for MSV (Adam Kidd, Electrical Qualifying Supervisor, MSV).',
  },
  {
    id: 'radiator-upgrade',
    category: 'Planned Asset Management',
    title: 'Electric Radiator Upgrade Project',
    clientType: 'Housing Asset Management',
    scopeSummary:
      'Coordinated replacement and electrical upgrading of domestic heating circuits and electric radiator installations across managed residential stock.',
    deliveryApproach:
      'Hands-on project leadership, structured resident communication and qualified engineering teams working to planned asset management schedules.',
    outcomeReference:
      'Commended by Planned Surveyor — Asset Management Chris Rawcliffe for collaborative delivery, team efficiency and professionalism.',
  },
  {
    id: 'isolator-rollout',
    category: 'Specialist DNO Isolator Works',
    title: '100A Double-Pole Isolator Installation Programmes',
    clientType: 'Housing Associations & Portfolio Landlords (Nationwide)',
    scopeSummary:
      'Over 12,000 installations of 100 amp double-pole isolators (Wylex Rec2, Rec2SPD, Rec4 and Click DB750) completed across more than five years.',
    deliveryApproach:
      'SIP-registered and DNO-authorised cut-out removal by individually authorised operatives using individually identifiable sealing equipment and documented records.',
    outcomeReference:
      'Enables safe electrical isolation ahead of consumer unit upgrades and multi-trade maintenance programmes across the UK.',
  },
  {
    id: 'ventilation-upgrades',
    category: 'Ventilation & Audited Compliance',
    title: 'Domestic Ventilation, PIV & Audited Contractor Standards',
    clientType: 'Social Housing Providers',
    scopeSummary:
      'Installation of extractor fans and loft-mounted Positive Input Ventilation (PIV) units with dedicated electrical feeds and fused isolation.',
    deliveryApproach:
      'Survey-led specification matched to property layout, paired with clean containment, post-installation testing and documented audit records.',
    outcomeReference:
      'External client audit feedback from Electrical Safety Manager Chris Topham ranked Manchester Electrical top-scoring contractor for three consecutive months.',
  },
];

export const ISOLATOR_MODELS = [
  {
    model: 'Wylex Standard Rec2',
    poles: '2-Pole (100A)',
    application: 'Standard single-phase domestic & social housing isolation between meter and consumer unit.',
    feature: 'Lockable isolator switch enabling safe isolation for future consumer unit changes.',
  },
  {
    model: 'Wylex Rec2SPD',
    poles: '2-Pole + Type 2 SPD',
    application: 'Combined 100A isolation with integrated Surge Protection Device to meet 18th Edition BS 7671.',
    feature: 'Saves enclosure space where consumer units lack room for retrofitted surge protection.',
  },
  {
    model: 'Wylex Rec4',
    poles: '4-Pole (100A)',
    application: 'Three-phase commercial, communal block and multi-supply electrical installations.',
    feature: 'Simultaneous isolation across three phases and neutral under load.',
  },
  {
    model: 'Click DB750',
    poles: 'Switched Fused Isolator',
    application: 'Sub-mains protection where meter tails exceed standard DNO length limits (typically >3m).',
    feature: 'Compact metal-clad BS 88 fuse carrier protecting extended distribution tails.',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'What electrical services does Manchester Electrical provide?',
    answer:
      'Manchester Electrical delivers social housing electrical programmes, periodic inspecting and testing (EICRs), commercial and industrial electrical installations, domestic rewires and repairs, ventilation and PIV upgrades, and specialist 100A double-pole isolator installations.',
  },
  {
    question: 'Does Manchester Electrical work with housing associations and local authorities?',
    answer:
      'Yes. Social housing electrical compliance is a core part of our business. We work with housing providers including MSV and Irwell Valley Homes (IVH) across EICR cycles, remedial works, responsive maintenance, electric radiator upgrades, ventilation projects and double-pole isolator programmes.',
  },
  {
    question: 'Can Manchester Electrical manage electrical testing programmes across multiple properties?',
    answer:
      'Yes. We coordinate multi-property EICR inspection schedules and use the Epix portal so asset managers and safety leads can track jobs, inspect photographic evidence and download electrical certificates, generally available within a few days.',
  },
  {
    question: 'What is an EICR and how often is it required in the UK?',
    answer:
      'An Electrical Installation Condition Report (EICR) assesses the safety of fixed wiring against BS 7671 (18th Edition IET Wiring Regulations). For private and social rented residential properties in England, regulations require an EICR at least every 5 years (or sooner if specified). For commercial and industrial premises, recommended intervals typically range from 1 to 5 years depending on building type, usage and risk assessment.',
  },
  {
    question: 'What is a 100A double-pole isolator and why do you remove main cut-outs?',
    answer:
      'A 100A double-pole isolator sits between the electricity meter and consumer unit so the installation can be safely isolated without disturbing the Distribution Network Operator (DNO) cut-out fuse. Manchester Electrical is DNO-authorised and SIP-registered to safely remove and reseal main cut-outs using unique engineer-traceable sealing pliers.',
  },
  {
    question: 'What geographic areas does Manchester Electrical cover?',
    answer:
      'From our base in Abbey Hey, Manchester (M18 8QU), we serve Manchester, Greater Manchester and surrounding North West areas across domestic, commercial and social housing contracts. Specialist 100A double-pole isolator programmes are available nationwide for housing portfolios.',
  },
  {
    question: 'How do we request a quotation or discuss a tender?',
    answer:
      'You can submit your project requirements using our structured enquiry form on the Contact page, or call our team directly on 0161 732 7769. We provide free, no-obligation quotations and site inspections for domestic, commercial and housing-sector enquiries.',
  },
];

export const SOCIAL_HOUSING_FAQS: FaqItem[] = [
  {
    question: 'How do housing providers access EICR certificates and job photos?',
    answer:
      'Jobs delivered through our Epix workflow include structured progress tracking, staged photographic evidence and downloadable NAPIT electrical certificates, allowing safety and asset management teams to retrieve compliance records without chasing paperwork.',
  },
  {
    question: 'How do you handle C1, C2 and FI observations found during an EICR?',
    answer:
      'Where an inspection identifies dangerous (C1), potentially dangerous (C2) or further investigation (FI) items, our engineers document the issue clearly and coordinate remedial works promptly so housing providers can meet statutory 28-day compliance timeframes.',
  },
  {
    question: 'Can you carry out main cut-out isolation before consumer unit upgrades?',
    answer:
      'Yes. Our SIP-registered engineers hold DNO authorisation to remove main cut-outs, install 100A double-pole isolators (including Rec2SPD surge-protected units) and apply engineer-traceable security seals.',
  },
  {
    question: 'Do you coordinate resident access and minimise disruption?',
    answer:
      'Yes. Our teams work in occupied social housing properties daily, following pre-agreed appointment processes, site risk assessments and tidy working practices to keep disruption to residents to a minimum.',
  },
];

export const TESTING_FAQS: FaqItem[] = [
  {
    question: 'Does every commercial property legally require an annual EICR?',
    answer:
      'No. Inspection intervals are not a single blanket rule for every commercial building. Under IET Guidance Note 3 and BS 7671, recommended periodic inspection intervals vary by environment—typically 5 years for offices and shops, 3 years for industrial premises, and 1 year for higher-risk environments such as construction sites or swimming pools, or as determined by a qualified inspector.',
  },
  {
    question: 'What happens during an EICR inspection?',
    answer:
      'A qualified engineer carries out a thorough visual inspection of accessories, enclosures and earthing, followed by dead testing (continuity, insulation resistance, polarity) and live testing (earth fault loop impedance, prospective fault current and RCD trip times) before issuing a formal NAPIT report.',
  },
  {
    question: 'What is included alongside EICR testing?',
    answer:
      'Depending on your building requirements, we can schedule Emergency Lighting Inspection & Testing, Portable Appliance Testing (PAT), Visual Inspections, Landlord Safety Certificates, and Electrical Installation Certificates (EICs) for remedial or upgrade works.',
  },
  {
    question: 'How long are electrical circuits switched off during testing?',
    answer:
      'Dead testing requires circuits to be safely isolated temporarily while measurements are taken. For commercial sites and occupied properties, we plan isolation windows carefully with facilities managers or residents to limit operational downtime.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'What happens after we submit a project enquiry?',
    answer:
      'Your enquiry is reviewed by our technical team, categorised by service type (commercial, social housing, testing, ventilation or domestic), and assigned to the relevant lead to arrange a site survey, scope review or quotation.',
  },
  {
    question: 'Can we share tender scopes without uploading sensitive files online?',
    answer:
      'Yes. Our enquiry form collects your project summary, property count and procurement notes securely without requiring confidential tender attachments upfront. Once a team member contacts you, we agree an appropriate handover method for specifications and asset schedules.',
  },
  {
    question: 'Are quotations free and without obligation?',
    answer:
      'Yes. We offer free, no-obligation quotations and site assessments across our domestic, commercial and social housing services.',
  },
];
