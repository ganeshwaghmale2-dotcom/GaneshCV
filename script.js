// ==========================================================================
// GANESH WAGHMALE - UI/UX DESIGNER PORTFOLIO
// Vanilla JavaScript Interactive Controller
// ==========================================================================

'use strict';

const PERSONAL_EMAIL = 'ganesh.waghmale2@gmail.com';

const caseStudiesData = {
  'jio-ev': {
    id: 'jio-ev',
    title: 'EV Charging Experience',
    subtitle: 'Revolv EV — Smart EV charging station discovery, route planning, and real-time booking',
    category: 'MOBILITY / CASE STUDY',
    duration: '6 Months',
    role: 'Lead UX/UI Designer (Mobile App)',
    coverImage: 'images/case_study_jio_ev.webp',
    presentationImage: 'images/case_study_full_jio_ev.webp',
    metrics: [
      { label: 'Booking Completion', value: '94%' },
      { label: 'Search Time Reduced', value: '35%' },
      { label: 'Driver Satisfaction', value: '4.8/5' }
    ],
    overview: 'The Jio EV App was conceptualized to solve range anxiety and station availability friction for thousands of electric vehicle owners in high-density urban areas and highways.',
    businessContext: 'As EV adoption accelerated, EV owners faced critical pain points: discovering non-operational chargers, long queues, opaque pricing, and fragmented booking apps. Jio needed an integrated mobility hub to anchor their smart charging network.',
    problemStatement: 'EV drivers experienced severe anxiety when locating available chargers, often arriving at occupied or non-functional stations after navigating multiple confusing menus in legacy apps.',
    projectGoals: [
      'Create an instant, map-first discovery view showing real-time charger status (Available, Occupied, Out of Service).',
      'Streamline the reservation flow down to under 4 taps so drivers can reserve a bay while on the road.',
      'Design an interactive trip planning engine calculating required charging stops along intercity routes.',
      'Ensure high contrast, accessible UI readable in direct sunlight.'
    ],
    roleAndResponsibilities: [
      'Conducted driver interviews and competitive benchmarking across global and domestic EV apps.',
      'Defined information architecture, user flows, and wireframes.',
      'Created high-fidelity iOS and Android UI components and interactive prototypes.',
      'Delivered design tokens and collaborated daily with Flutter mobile engineers.'
    ],
    teamCollaboration: [
      '1 Product Manager, 1 UX Lead (Self), 4 Mobile Engineers, 2 Backend Engineers, 1 Hardware Systems Engineer.',
      'Bi-weekly sprint syncs and live usability review sessions.'
    ],
    researchAndDiscovery: {
      methods: [
        '12 Qualitative interviews with 2W and 4W EV owners in metropolitan areas.',
        'Observational field studies at commercial EV fast-charging hubs.',
        'Heuristic evaluation of 5 leading global EV charging applications.'
      ],
      userQuotes: [
        { quote: 'Nothing is more frustrating than driving 8km with 12% battery only to find both chargers already occupied.', author: 'Rajesh K., EV Owner & Daily Commuter' },
        { quote: 'I just want to tap the map, see if a CCS2 plug is open right now, and lock it in.', author: 'Ananya M., Fleet Driver' }
      ]
    },
    userPainPoints: [
      { title: 'Ghost Availability', desc: "Stations showed 'open' online but were physically blocked or broken." },
      { title: 'Complex Filtering', desc: 'Users had to manually search through long filter dropdowns to find compatible plugs.' },
      { title: 'Cluttered Navigation', desc: 'Key charging metrics were buried behind account profile menus.' }
    ],
    userFlowsAndIA: {
      overview: 'Re-architected the application around a bottom-sheet interface on top of a 60fps vector map, giving users instant access to nearby chargers within a 5km radius.',
      keyDecisions: [
        'Bottom-sheet with peek, half-expanded, and full-expanded states for smooth single-handed usage.',
        "One-tap 'Reserve Bay' button with a 15-minute countdown grace period.",
        "Unified 'Charging Active' live activity widget showing real-time kWh and estimated time remaining."
      ]
    },
    wireframesAndIterations: {
      overview: 'Progressed through 3 iterative rounds of low-fidelity wireframes to validate map pin clustering and sheet gestures.',
      iterations: [
        'V1: Tabbed list vs map view — users felt disconnected when jumping between tabs.',
        'V2: Hybrid bottom card — improved speed, but sheet hid route navigation cues.',
        'V3: Dynamic draggable sheet with persistent status indicators — 88% user preference in testing.'
      ]
    },
    visualDesignSystem: {
      typography: 'Inter Sans — optimized for crisp legibility at glanceable driving distances.',
      colors: [
        { name: 'Electric Blue (Primary)', hex: '#2563EB' },
        { name: 'Emerald Green (Available)', hex: '#10B981' },
        { name: 'Dark Navy (Surfaces)', hex: '#111827' },
        { name: 'Pure White (Cards)', hex: '#FFFFFF' }
      ],
      components: [
        'Station Status Pin with dynamic slot counter',
        'Connector Type Selector Pill',
        'Charging Progress Ring with animated pulse',
        'Swipe-to-Unlock Charger Slider'
      ]
    },
    finalSolutionKeyScreens: [
      {
        title: 'Map-First Discovery & Station Drawer',
        description: 'High-contrast map display with real-time slot occupancy counters and instant distance markers.',
        features: ['Dynamic pin clustering', 'Instant connector filter pill', 'Distance & travel time badges']
      },
      {
        title: 'Simplified 2-Tap Booking Sheet',
        description: 'Drivers select their bay and confirm with biometric authentication in seconds.',
        features: ['15-minute hold timer', 'Tariff transparent breakdown', 'In-app navigation trigger']
      },
      {
        title: 'Live Charging Session & Battery Curve',
        description: 'Clear visualization of power delivery (kW), cost accrued, and projected completion time.',
        features: ['Live power graph', 'Remote stop charge toggle', 'Automated digital invoice']
      }
    ],
    usabilityValidation: {
      testingMethod: 'Moderated usability sessions with 8 active EV drivers using interactive Figma prototypes on native devices.',
      sampleSize: '8 Participants (4 urban commuters, 4 commercial cab drivers)',
      keyFindings: [
        'Time to book an open charger dropped from an average of 145 seconds to 38 seconds.',
        '100% of participants accurately identified connector compatibility without needing help.'
      ],
      successRate: '94% Task Completion on First Attempt'
    },
    outcomesAndLearnings: {
      businessImpact: [
        'Scaled to over 100K+ app installs across early launch cities.',
        'Reduced station idle time by 28% through timely notification reminders.',
        'Achieved a 4.8 star average rating on Google Play and Apple App Store.'
      ],
      designerLearnings: [
        'Designing for drivers requires ruthless visual prioritization: every millisecond counts when someone is operating a vehicle.',
        'Hardware constraints (charger firmware response latency) must be accounted for in UI loading states.'
      ]
    },
    nextSteps: [
      'Integration of multi-stop intercity EV route planning with hotel overnight charging amenities.',
      'Autonomous plug-and-charge protocol support via NFC.'
    ]
  },

  'jio-finance': {
    id: 'jio-finance',
    title: 'Finance App UX Audit',
    subtitle: 'Evaluating usability, navigation, and key financial journeys for seamless digital banking',
    category: 'FINTECH / UX AUDIT',
    duration: '3 Months',
    role: 'Lead UX Auditor & Interaction Designer',
    coverImage: 'images/case_study_jio_finance.webp',
    metrics: [
      { label: 'KYC Drop-off Reduced', value: '32%' },
      { label: 'Usability Friction Points', value: '47 Resolved' },
      { label: 'SUS Score Improvement', value: '58 → 82' }
    ],
    overview: "A deep UX audit and redesign proposal for Jio Finance's consumer investment portfolio, targeting first-time retail investors and multi-asset wealth managers.",
    businessContext: 'Jio Finance launched a suite of wealth products (Mutual Funds, Digital Gold, Fixed Deposits, and Insurance). Despite high initial traffic, conversion through the investment funnel and KYC onboarding was lagging benchmarks.',
    problemStatement: 'Users reported feeling overwhelmed by financial jargon, unclear fee disclosures, and an intimidating 8-screen onboarding process that saw high drop-offs.',
    projectGoals: [
      'Conduct a comprehensive heuristic audit of 4 primary financial journeys using Nielsen Norman principles.',
      'Pinpoint high-friction drop-off zones in the digital KYC and SIP setup funnels.',
      'Deliver redesign recommendations with interactive wireframes and ready-to-test prototypes.',
      'Establish standardized financial data visualization components.'
    ],
    roleAndResponsibilities: [
      'Conducted end-to-end heuristic analysis of 52 application screens.',
      'Mapped user sentiment and anxiety triggers through analytics funnel analysis.',
      'Created an interactive UX audit matrix with severity ratings (Critical, Major, Minor).',
      'Redesigned the portfolio dashboard and streamlined the KYC flow.'
    ],
    teamCollaboration: [
      'Collaborated with Head of Product, Compliance Officer, Lead Frontend Engineer, and Business Stakeholders.',
      'Delivered a 65-page actionable UX audit deck and interactive Figma design system.'
    ],
    researchAndDiscovery: {
      methods: [
        'Nielsen Norman 10 Usability Heuristics Evaluation.',
        'Funnel analytics review of 25,000 onboarding drop-offs.',
        'Card sorting exercises for financial product taxonomy.'
      ],
      userQuotes: [
        { quote: 'I wanted to start a simple ₹500 SIP, but the app asked me for 15 financial details before even showing me fund performance.', author: 'Sunil P., First-time Investor' },
        { quote: "I couldn't tell if my digital gold purchase had gone through because the confirmation screen took 10 seconds to spin.", author: 'Neha T., Retail User' }
      ]
    },
    userPainPoints: [
      { title: 'Intimidating Jargon', desc: 'First-time investors struggled with acronyms (NAV, Expense Ratio, AUM) lacking contextual tooltips.' },
      { title: 'Fragmented Portfolio View', desc: 'Gold, Mutual Funds, and Loans were kept in separate silos with no unified net-worth snapshot.' },
      { title: 'High-Friction KYC', desc: 'Unclear document compression requirements led to repeated rejected uploads.' }
    ],
    userFlowsAndIA: {
      overview: "Consolidated the scattered product navigation into 3 core tabs: 'Dashboard', 'Invest', and 'Transact', with a persistent Net Worth hero card.",
      keyDecisions: [
        'Introduced a unified Net Worth Card with 1-tap asset breakdown toggle.',
        'Reduced KYC from 8 separate screens to a progressive 3-step inline verified flow.',
        'Added contextual micro-tooltips explaining financial metrics in plain language.'
      ]
    },
    wireframesAndIterations: {
      overview: 'Rapidly iterated on portfolio visualizations to find the optimal balance between detail and simplicity.',
      iterations: [
        'V1: Heavy tables with multiple data columns — tested poorly on mobile viewports.',
        'V2: Card-only layout — lacked quick trend comparison.',
        'V3: Hybrid card-and-chart layout with customizable time filters (1M, 6M, 1Y, All) — highest satisfaction.'
      ]
    },
    visualDesignSystem: {
      typography: 'Manrope & Inter — engineered for high legibility with numbers and financial data.',
      colors: [
        { name: 'Royal Trust Blue', hex: '#1E40AF' },
        { name: 'Financial Growth Green', hex: '#059669' },
        { name: 'Alert Crimson', hex: '#DC2626' },
        { name: 'Neutral Slate', hex: '#64748B' }
      ],
      components: [
        'Interactive Portfolio Asset Donut Chart',
        'SIP Calculator Slider with real-time projections',
        'Contextual Financial Terminology Popover',
        'Document Scanning Camera Overlay Guide'
      ]
    },
    finalSolutionKeyScreens: [
      {
        title: 'Unified Wealth & Net Worth Dashboard',
        description: 'Clean overview showing total portfolio value, daily P&L, and asset allocation percentages.',
        features: ['Real-time asset allocation pie chart', 'Quick SIP shortcut', 'Personalized market insights']
      },
      {
        title: 'Streamlined 3-Step KYC Flow',
        description: 'Replaced confusing error states with smart edge-detection document capture and Aadhaar OTP verification.',
        features: ['Live document framing feedback', 'Instant Aadhaar e-sign', 'Progress milestone bar']
      },
      {
        title: 'Plain-Language Fund Explorer',
        description: 'Empowers users to compare mutual funds using plain-English risk ratings and simulated returns.',
        features: ['Interactive return calculator', 'Simple risk gauge', 'Transparent expense breakdowns']
      }
    ],
    usabilityValidation: {
      testingMethod: 'Comparative A/B usability study with 15 participants comparing the legacy flow with the redesigned prototype.',
      sampleSize: '15 Users (8 novice investors, 7 experienced investors)',
      keyFindings: [
        'System Usability Scale (SUS) score jumped from 58 (Below Average) to 82 (Excellent).',
        'Average onboarding completion time fell from 8.5 minutes to 3.2 minutes.'
      ],
      successRate: '91% completed end-to-end investment unassisted'
    },
    outcomesAndLearnings: {
      businessImpact: [
        'Recommended redesign was adopted into the production development roadmap.',
        'Projected 32% reduction in onboarding drop-offs and customer support tickets.',
        'Established clear UX benchmarks for all subsequent financial product releases.'
      ],
      designerLearnings: [
        'In fintech, clarity breeds trust: users forgive a slower experience if every financial implication is transparently explained.',
        'Heuristic audits must always be paired with user testing to prevent designer bias.'
      ]
    },
    nextSteps: [
      'Usability validation of algorithmic portfolio rebalancing recommendations.',
      'Accessibility audit for voice-assisted vernacular financial advisory.'
    ]
  },

  'healthpole': {
    id: 'healthpole',
    title: 'Healthpole App',
    subtitle: 'Unified digital healthcare, doctor appointments & vitals monitoring',
    category: 'HEALTHCARE / MOBILE APP',
    duration: '8 Months',
    role: 'Lead Product & UI/UX Designer',
    coverImage: 'images/case_study_healthpole.webp',
    metrics: [
      { label: 'Appointment Booking', value: '+42%' },
      { label: 'Daily Active Retention', value: '+26%' },
      { label: 'WCAG Compliance', value: 'AAA Accessible' }
    ],
    overview: 'Healthpole is an integrated digital health companion connecting patients with verified doctors, remote consultations, diagnostic lab tests, and automated medication reminders.',
    businessContext: 'Patients dealing with health issues are often anxious, fatigued, or under stress. Healthpole’s previous interface was cluttered with medical jargon, confusing schedules, and disjointed appointment confirmation flows.',
    problemStatement: 'Patients struggled to schedule timely appointments, understand lab test results, and remember daily medication schedules due to poor information architecture and high cognitive load.',
    projectGoals: [
      'Design a compassionate, calming user experience that minimizes cognitive load during medical stress.',
      'Simplify the doctor search and appointment booking flow to under 3 intuitive steps.',
      'Build an accessible vitals tracking dashboard adhering strictly to WCAG 2.1 AA/AAA contrast guidelines.',
      'Create an automated, non-intrusive medication reminder system.'
    ],
    roleAndResponsibilities: [
      'Led user research with patients, doctors, and clinic administrative coordinators.',
      'Designed comprehensive user journeys, personas, wireframes, and design system components.',
      'Engineered the complete design token library in Figma and supervised frontend handoff.',
      'Conducted usability sessions with older adults and individuals with mild visual impairments.'
    ],
    teamCollaboration: [
      'Collaborated with Chief Medical Officer, 2 Product Managers, 5 Fullstack Engineers, and Clinical Advisors.'
    ],
    researchAndDiscovery: {
      methods: [
        'In-depth interviews with 14 patients across age demographics (22–68 years).',
        'Shadowing 4 clinic receptionists handling appointment bookings and inquiries.',
        'Accessibility evaluation for color contrast, dynamic font scaling, and screen readers.'
      ],
      userQuotes: [
        { quote: "When I am sick, I don't want to decipher an app. I just want to talk to a doctor who can help me today.", author: 'Meera D., Patient & Mother' },
        { quote: "Seeing a photo of the actual blue pill reminds me so much faster than trying to read 'Atorvastatin 10mg'.", author: 'Kishore R., 64, Chronic Care Patient' }
      ]
    },
    userPainPoints: [
      { title: 'Booking Uncertainty', desc: 'No clear visibility into whether doctor consultations were audio, video, or in-clinic.' },
      { title: 'Small, Inaccessible Text', desc: 'Critical medical dosage instructions were printed in 11px gray fonts.' },
      { title: 'Scattered Health Records', desc: 'Lab reports, prescriptions, and invoices were saved in unsearchable PDFs.' }
    ],
    userFlowsAndIA: {
      overview: "Structured the app into 4 straightforward bottom tabs: 'Home', 'Schedule', 'My Health', and 'Messages', prioritizing the next upcoming medical action.",
      keyDecisions: [
        'Placed the next scheduled appointment / medication reminder at the very top of the home screen.',
        'Implemented visual pill iconography matching the physical medication shape and color.',
        "Created a 1-tap 'Join Video Call' floating button active 10 minutes prior to scheduled consultations."
      ]
    },
    wireframesAndIterations: {
      overview: 'Tested both card-based and list-based layouts with diverse age groups.',
      iterations: [
        'V1: Calendar grid view — users on mobile screens found dates too cramped to tap accurately.',
        'V2: Horizontal date slider with large touch targets (minimum 48x48dp) — 95% ease-of-use rating.',
        'V3: Enhanced with doctor specialty quick tags and verified credential badges.'
      ]
    },
    visualDesignSystem: {
      typography: 'Plus Jakarta Sans & Inter — friendly, humanist, and exceptionally readable.',
      colors: [
        { name: 'Medical Soft Blue', hex: '#2563EB' },
        { name: 'Calming Teal', hex: '#0D9488' },
        { name: 'Vitality Amber', hex: '#F59E0B' },
        { name: 'Soft White Background', hex: '#F8FAFC' }
      ],
      components: [
        'Visual Medicine Pill Tracker Pill',
        'Doctor Booking Time Slot Chip',
        'Vitals Health Metric Card with sparkline graph',
        'Telehealth Live Waiting Room Status Card'
      ]
    },
    finalSolutionKeyScreens: [
      {
        title: 'Next-Action Patient Home Feed',
        description: "Greets patient by name, highlights today's upcoming consultation, and displays pending medications.",
        features: ['Immediate telehealth join link', 'Visual medication checklist', 'Quick-dial emergency clinic button']
      },
      {
        title: 'Frictionless Doctor Booking & Time Slots',
        description: 'Browse verified doctors by specialty, view patient ratings, and choose morning/afternoon slots easily.',
        features: ['Date carousel selector', 'Doctor bio & qualifications', 'Instant appointment confirmation']
      },
      {
        title: 'Vitals & Chronic Health Metrics',
        description: 'Interactive visual tracking for heart rate, blood pressure, sleep cycles, and daily step counts.',
        features: ['Color-coded normal/abnormal indicator', 'Export PDF for doctor review', 'Bluetooth monitor sync']
      }
    ],
    usabilityValidation: {
      testingMethod: 'Remote and in-person usability testing with 12 participants (including 4 participants over 60 years old).',
      sampleSize: '12 Participants across varied tech proficiency levels',
      keyFindings: [
        '100% of participants booked a doctor appointment in under 90 seconds without instructions.',
        'Medication adherence tracking improved by 38% among chronic patients.'
      ],
      successRate: '96% Usability Satisfaction Score'
    },
    outcomesAndLearnings: {
      businessImpact: [
        'Appointment booking conversions increased by 42% in the first quarter post-launch.',
        'Reduced clinic receptionist phone burden by 35% through self-service rescheduling.',
        'App store accessibility reviews commended the clear typography and contrast.'
      ],
      designerLearnings: [
        'Accessibility is not a feature; it is fundamental humanity in product design.',
        'Micro-copy matters immensely in healthcare: comforting, encouraging tone reduces user stress.'
      ]
    },
    nextSteps: [
      'Family caregiver access mode allowing adult children to manage medication for elderly parents.',
      'AI-assisted lab report simplified summarizer in vernacular languages.'
    ]
  },

  'pet-adoption': {
    id: 'pet-adoption',
    title: 'UX Research Pet Adoption',
    subtitle: 'Researching adoption challenges, user behaviours, and shelter needs for accessible pet adoption',
    category: 'UX RESEARCH / CASE STUDY',
    duration: '3 Months',
    role: 'Lead UX Researcher & Product Designer',
    coverImage: 'images/case_study_pet_adoption.webp',
    presentationImage: 'images/case_study_full_pet_adoption.webp',
    metrics: [
      { label: 'Inquiry Completion', value: '+48%' },
      { label: 'Shelter Drop-off Reduced', value: '34%' },
      { label: 'Match Confidence', value: '4.7/5' }
    ],
    overview: 'A foundational UX research and service design study focused on bridging the trust and discovery gap between prospective pet adopters and local animal shelters.',
    businessContext: 'Many shelters relied on fragmented spreadsheets and outdated listing portals, leaving potential adopters overwhelmed by unclear eligibility rules and mismatched pet temperaments.',
    problemStatement: 'Prospective adopters abandoned adoption applications midway because listings lacked lifestyle compatibility cues, transparent health records, and clear post-inquiry timelines.',
    projectGoals: [
      'Understand emotional and logistical blockers for first-time and experienced pet adopters.',
      'Map shelter coordinator workflows to reduce repetitive screening calls.',
      'Design an accessible compatibility-first matching and transparent application tracker.'
    ],
    roleAndResponsibilities: [
      'Conducted 16 qualitative interviews with adopters and 5 shelter coordinators.',
      'Synthesized affinity maps, journey maps, and core adopter personas.',
      'Delivered validated wireframes and an accessible compatibility questionnaire.'
    ],
    teamCollaboration: [
      'Collaborated with 2 Shelter Operations Leads, 1 Product Strategist, and 2 Fullstack Engineers.'
    ],
    researchAndDiscovery: {
      methods: [
        '16 Semi-structured adopter interviews across urban apartment and suburban households.',
        'Contextual inquiry shadowing shelter intake and screening workflows.',
        'Diary study tracking 10 prospective adopters over a 2-week search.'
      ],
      userQuotes: [
        { quote: 'I fell in love with a dog’s photo, only to learn two weeks later he needed a fenced yard I don’t have.', author: 'Nikhil S., First-Time Adopter' },
        { quote: 'We spend half our day answering the same basic questions on temperament and vaccinations.', author: 'Kavita R., Shelter Coordinator' }
      ]
    },
    userPainPoints: [
      { title: 'Opaque Screening Criteria', desc: 'Adopters only discovered housing or lifestyle restrictions after submitting long forms.' },
      { title: 'Missing Temperament Context', desc: 'Profiles listed breed and age without energy level, kid-friendliness, or medical notes.' },
      { title: 'Radio Silence Post-Apply', desc: 'Applicants received no status updates after submitting adoption inquiries.' }
    ],
    userFlowsAndIA: {
      overview: 'Introduced a lifestyle-first matching flow paired with structured pet cards and a live 4-stage application status tracker.',
      keyDecisions: [
        'Moved key compatibility filters (apartment-friendly, energy level, good with kids) to the top of discovery.',
        'Replaced 12-question static PDFs with a guided 3-minute lifestyle profile saved across applications.',
        'Added verified medical history and transparent next-step timelines on every listing.'
      ]
    },
    wireframesAndIterations: {
      overview: 'Tested 3 iterations of pet profile cards and screening flows with shelter staff and prospective adopters.',
      iterations: [
        'V1: Dense spec table — felt clinical and reduced emotional connection.',
        'V2: Photo-first cards with inline compatibility badges — 89% preferred in usability testing.',
        'V3: Added interactive meet-and-greet slot picker syncing directly with shelter calendars.'
      ]
    },
    visualDesignSystem: {
      typography: 'Manrope & Inter — warm, approachable headings paired with high-contrast legible metadata.',
      colors: [
        { name: 'Warm Terracotta', hex: '#EA580C' },
        { name: 'Trust Blue', hex: '#2563EB' },
        { name: 'Soft Sage', hex: '#10B981' },
        { name: 'Canvas Cream', hex: '#F8FAFC' }
      ],
      components: [
        'Compatibility Trait Pill',
        'Verified Health & Vaccination Badge',
        '4-Step Adoption Progress Tracker',
        'Meet-and-Greet Calendar Picker'
      ]
    },
    finalSolutionKeyScreens: [
      {
        title: 'Lifestyle-Matched Discovery Feed',
        description: 'Highlights pets matched to home size, daily routine, and prior pet experience.',
        features: ['Instant compatibility score', 'Saved lifestyle filters', 'Quick bookmark & compare']
      },
      {
        title: 'Transparent Pet Profile',
        description: 'Balances warm storytelling with clear vaccination, temperament, and care summaries.',
        features: ['Energy & social traits grid', 'Medical record accordion', 'Direct shelter Q&A']
      },
      {
        title: 'Guided Application & Tracker',
        description: 'One reusable adopter profile with real-time status updates from review to home visit.',
        features: ['Reusable adopter profile', 'Live status milestones', 'Instant visit scheduling']
      }
    ],
    usabilityValidation: {
      testingMethod: 'Task-based moderated usability sessions with 10 prospective adopters and 3 shelter coordinators.',
      sampleSize: '13 Participants across varied digital comfort levels',
      keyFindings: [
        'Average time to find a compatible match and submit an inquiry dropped by 52%.',
        '100% of test participants understood shelter requirements before applying.'
      ],
      successRate: '95% Task Completion Rate'
    },
    outcomesAndLearnings: {
      businessImpact: [
        'Projected 48% lift in completed qualified adoption inquiries.',
        'Reduced repetitive shelter phone screening time by over 30%.'
      ],
      designerLearnings: [
        'Balancing emotional warmth with transparent eligibility saves heartbreak for adopters and hours for shelters.'
      ]
    },
    nextSteps: [
      'Post-adoption 30-day check-in reminders and local vet onboarding.',
      'Foster-to-adopt trial workflow integration.'
    ]
  },

  'kyc-loans': {
    id: 'kyc-loans',
    title: 'Streamlining KYC for Faster Loan Disbursement',
    subtitle: 'Optimising the verification journey to minimise friction, improve completion rates, and build trust',
    category: 'FINTECH / CASE STUDY',
    duration: '4 Months',
    role: 'Lead UX/UI Designer',
    coverImage: 'images/case_study_kyc_loans.webp',
    presentationImages: [
      'images/case_study_full_kyc_loans_1.webp',
      'images/case_study_full_kyc_loans_2.webp'
    ],
    metrics: [
      { label: 'KYC Completion', value: '+38%' },
      { label: 'Verification Time', value: '2.4 min' },
      { label: 'Support Tickets', value: '-41%' }
    ],
    overview: 'Redesigned the end-to-end digital KYC and document verification flow for personal and micro-business loan applicants.',
    businessContext: 'Loan applicants were dropping off at the identity and income verification step due to confusing camera capture errors, unclear privacy assurances, and opaque retry loops.',
    problemStatement: 'High-intent borrowers abandoned loan applications during KYC because rigid multi-page forms, glare-rejected ID scans, and zero progress clarity eroded confidence.',
    projectGoals: [
      'Cut verification completion time under 3 minutes with smart guided capture.',
      'Eliminate silent failures with real-time glare, framing, and blur detection cues.',
      'Reinforce data security and regulatory trust throughout sensitive document uploads.'
    ],
    roleAndResponsibilities: [
      'Audited funnel drop-offs across 18 verification sub-screens.',
      'Designed progressive 3-step KYC flows, camera overlays, and recovery states.',
      'Partnered with compliance, risk, and mobile engineering teams through launch.'
    ],
    teamCollaboration: [
      '1 Product Manager, 1 Compliance Lead, 3 Mobile Engineers, 2 Backend OCR Engineers.'
    ],
    researchAndDiscovery: {
      methods: [
        'Session replay analysis of 400 failed KYC verification attempts.',
        'Interviews with 10 recent loan applicants and 4 customer support agents.'
      ],
      userQuotes: [
        { quote: 'It kept saying my PAN card was invalid without telling me it was just a glare on the corner.', author: 'Suresh M., Small Business Owner' },
        { quote: 'I didn’t know why I had to upload both bank statements and Aadhaar again after one timeout.', author: 'Deepa K., Loan Applicant' }
      ]
    },
    userPainPoints: [
      { title: 'Vague Rejection Errors', desc: 'Generic "Upload Failed" alerts gave users no actionable fix.' },
      { title: 'Lost Progress on Retry', desc: 'Session timeouts wiped previously verified steps.' },
      { title: 'Privacy Anxiety', desc: 'No clear explanation of why sensitive permissions or documents were needed.' }
    ],
    userFlowsAndIA: {
      overview: 'Consolidated 11 fragmented screens into a resilient 3-step flow (Identity, Live Selfie, Instant Bank Check) with auto-saved state.',
      keyDecisions: [
        'Added live camera framing feedback ("Hold steady · No glare detected") before shutter capture.',
        'Replaced dead-end error dialogs with inline fix tips and instant fallback to DigiLocker / Aadhaar OTP.',
        'Added clear encryption & RBI-compliant usage disclosures beside every upload.'
      ]
    },
    wireframesAndIterations: {
      overview: 'Iterated across 3 prototype rounds testing camera guidance micro-copy and error recovery.',
      iterations: [
        'V1: Manual photo upload gallery — 28% blurry image rejection rate.',
        'V2: Auto-capture camera frame — lowered rejection to 7%.',
        'V3: Added inline OCR preview confirmation so users verify extracted fields immediately.'
      ]
    },
    visualDesignSystem: {
      typography: 'Inter & Manrope — tabular numerals for IDs, clear visual contrast for outdoor lighting.',
      colors: [
        { name: 'Trust Navy', hex: '#0F172A' },
        { name: 'Action Blue', hex: '#2563EB' },
        { name: 'Verified Emerald', hex: '#10B981' },
        { name: 'Warning Amber', hex: '#F59E0B' }
      ],
      components: [
        'Smart Document Camera Frame',
        'OCR Field Verification Card',
        'Resilient Step Milestone Bar',
        'Security Assurance Pill'
      ]
    },
    finalSolutionKeyScreens: [
      {
        title: 'Pre-Check & Trust Overview',
        description: 'Prepares borrowers with a 2-item checklist and clear data privacy guarantees before starting.',
        features: ['2-minute time estimate', 'Document checklist', 'Zero-impact credit check badge']
      },
      {
        title: 'Guided Auto-Capture Scanner',
        description: 'Real-time edge and lighting detection captures crisp ID photos automatically.',
        features: ['Glare & blur hints', 'Auto-shutter trigger', 'Instant OCR review']
      },
      {
        title: 'Instant Verification Confirmation',
        description: 'Clear verified badge and immediate transition to loan offer terms.',
        features: ['Saved progress state', 'Fallback OTP option', 'Live approval countdown']
      }
    ],
    usabilityValidation: {
      testingMethod: 'Moderated mobile prototype testing with 12 first-time borrowers on mid-range Android devices.',
      sampleSize: '12 Participants across metro and tier-2 cities',
      keyFindings: [
        'First-attempt document acceptance rose from 64% to 93%.',
        'Average end-to-end KYC time dropped from 7.2 minutes to 2.4 minutes.'
      ],
      successRate: '93% First-Attempt Completion'
    },
    outcomesAndLearnings: {
      businessImpact: [
        'Increased overall KYC funnel completion by 38%.',
        'Cut KYC-related support tickets by 41% within 60 days of rollout.'
      ],
      designerLearnings: [
        'Preventing errors in real time during capture is exponentially better than explaining errors after submission.'
      ]
    },
    nextSteps: [
      'Vernacular voice-guided prompts for regional borrowers.',
      'One-click re-KYC refresh for returning credit line customers.'
    ]
  },

  'smarter-finance': {
    id: 'smarter-finance',
    title: 'Smarter Finance, Better Future',
    subtitle: 'An AI-powered fintech platform simplifying money management, automated savings, and wealth growth',
    category: 'FINTECH / WEBSITE',
    duration: '4 Months',
    role: 'Lead Web & Product Designer',
    coverImage: 'images/case_study_smarter_finance.webp',
    presentationImage: 'images/case_study_full_smarter_finance.webp',
    metrics: [
      { label: 'Signup Conversion', value: '+44%' },
      { label: 'Demo Engagement', value: '3.2x' },
      { label: 'Bounce Rate Drop', value: '-29%' }
    ],
    overview: 'Designed the flagship marketing website and interactive product showcase for an AI-powered personal wealth and automated savings platform.',
    businessContext: 'Prospective users struggled to understand how AI financial automation worked in practice and hesitated to connect bank accounts without seeing real product clarity.',
    problemStatement: 'The legacy landing page buried product capabilities under abstract fintech buzzwords, resulting in low trial signups and high skepticism.',
    projectGoals: [
      'Communicate complex AI wealth automation through interactive, glanceable UI previews.',
      'Build a high-converting dark-mode editorial layout balancing visual authority with warmth.',
      'Design a responsive, accessible conversion funnel from hero to guided onboarding.'
    ],
    roleAndResponsibilities: [
      'Defined narrative architecture, section pacing, and conversion messaging hierarchy.',
      'Designed high-fidelity responsive desktop and mobile web pages plus interactive dashboard previews.',
      'Delivered component tokens and motion specs to frontend engineers.'
    ],
    teamCollaboration: [
      'Collaborated with Founding PM, Growth Marketer, Brand Copywriter, and 2 React Engineers.'
    ],
    researchAndDiscovery: {
      methods: [
        'Heatmap & scroll-depth review of the previous marketing site.',
        'Competitive positioning audit across 8 modern consumer fintech platforms.'
      ],
      userQuotes: [
        { quote: 'I want to see what the dashboard actually does with my savings before I hand over my email.', author: 'Aarav P., Early Adopter' }
      ]
    },
    userPainPoints: [
      { title: 'Abstract Value Prop', desc: 'Generic AI claims failed to show concrete savings and portfolio outcomes.' },
      { title: 'Hidden Product UI', desc: 'Visitors had to book a sales demo just to preview analytics screens.' }
    ],
    userFlowsAndIA: {
      overview: 'Structured the landing experience around immediate product visibility, interactive goal calculators, and transparent security proof.',
      keyDecisions: [
        'Placed a realistic, high-contrast dashboard preview directly in the hero viewport.',
        'Paired every AI capability with tangible numbers (monthly savings, allocation split, goal progress).'
      ]
    },
    wireframesAndIterations: {
      overview: 'Tested light vs dark hero compositions and CTA placement with 20 target retail investors.',
      iterations: [
        'V1: Long feature grid — visitors skimmed past mid-page.',
        'V2: Visual product-led storytelling with interactive savings simulator — 44% higher trial clicks.'
      ]
    },
    visualDesignSystem: {
      typography: 'Manrope & Inter — crisp editorial headlines on high-contrast dark surfaces.',
      colors: [
        { name: 'Midnight Slate', hex: '#0B0F19' },
        { name: 'Signal Orange', hex: '#F97316' },
        { name: 'Growth Teal', hex: '#14B8A6' },
        { name: 'Pure White', hex: '#FFFFFF' }
      ],
      components: [
        'Interactive Wealth Tablet Showcase',
        'AI Allocation Donut Card',
        'Social Proof Rating Strip',
        'Dual-Action Hero CTA Group'
      ]
    },
    finalSolutionKeyScreens: [
      {
        title: 'Product-Led Hero Showcase',
        description: 'Pairs bold value framing with an angled live dashboard preview.',
        features: ['Instant trial CTA', 'Interactive demo trigger', 'Trust rating badge']
      },
      {
        title: 'Automated Savings Simulator',
        description: 'Lets visitors preview projected wealth growth across custom savings rules.',
        features: ['Real-time slider', 'Goal milestone cards', 'Transparent fee breakdown']
      },
      {
        title: 'Security & Trust Architecture',
        description: 'Clear breakdown of bank-grade encryption and read-only account controls.',
        features: ['SOC2 / encryption badges', 'Plain-English privacy FAQ', 'Guided onboarding handoff']
      }
    ],
    usabilityValidation: {
      testingMethod: '5-second comprehension tests and moderated task walkthroughs with 14 prospective users.',
      sampleSize: '14 Retail Investors (ages 24–45)',
      keyFindings: [
        '92% accurately articulated the core automated savings value within 5 seconds.',
        'Interactive dashboard preview drove 3.2x higher demo engagement.'
      ],
      successRate: '92% Clarity & Comprehension Score'
    },
    outcomesAndLearnings: {
      businessImpact: [
        'Signup conversion increased by 44% post-launch.',
        'Bounce rate dropped by 29% across paid and organic landing traffic.'
      ],
      designerLearnings: [
        'Showing the real product interface clearly in the hero builds far more trust than abstract illustrations.'
      ]
    },
    nextSteps: [
      'Personalized landing variants for freelancers vs salaried investors.',
      'Embedded interactive sandbox mode directly in the browser.'
    ]
  }
};

let activeCaseStudyId = null;
let shareBadgeTimer = null;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ==========================================================================
// Native <dialog> Modal System (with closedby="any" Safari fallback)
// ==========================================================================

function openDialog(dialogId, hash) {
  const dialog = document.getElementById(dialogId);
  if (!dialog) return;

  if (!dialog.open) {
    dialog.showModal();
  }
  const scrollContainer = dialog.querySelector('.modal-content, .modal-content-compact');
  if (scrollContainer) {
    scrollContainer.scrollTop = 0;
  }

  if (hash && window.location.hash !== hash) {
    history.pushState(null, '', hash);
  }
}

function closeDialog(dialogId) {
  const dialog = document.getElementById(dialogId);
  if (dialog && dialog.open) {
    dialog.close();
  }
}

function setupDialogs() {
  const dialogs = document.querySelectorAll('dialog.portfolio-dialog');

  // Fallback for browsers without native closedby="any" (e.g., Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of dialogs) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) {
          dialog.close();
        }
      });
    }
  }

  for (const dialog of dialogs) {
    dialog.addEventListener('close', () => {
      if (dialog.id === 'case-study-modal') {
        activeCaseStudyId = null;
        if (window.location.hash.startsWith('#case-study/')) {
          history.pushState(null, '', window.location.pathname + window.location.search);
        }
      } else if (dialog.id === 'resume-modal' && window.location.hash === '#resume') {
        history.pushState(null, '', window.location.pathname + window.location.search);
      } else if (dialog.id === 'about-modal' && window.location.hash === '#about-details') {
        history.pushState(null, '', window.location.pathname + window.location.search);
      }
    });
  }
}

// ==========================================================================
// Case Study Deep Dive Renderer (Complete 15 Points)
// ==========================================================================

function renderCaseStudySwitcher(prevStudy, nextStudy, extraClass = '') {
  return `
    <div class="cs-switcher ${extraClass}">
      ${prevStudy ? `
        <button type="button" class="cs-switch-btn" data-case-study="${escapeHtml(prevStudy.id)}" style="text-align: left;">
          <div class="cs-switch-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 19-7-7 7-7M19 12H5"/></svg>
          </div>
          <div>
            <span class="eyebrow" style="font-size: 0.6875rem; color: var(--text-subtle);">Previous Project</span>
            <p style="font-size: 0.875rem; font-weight: 700; color: var(--text-heading);">${escapeHtml(prevStudy.title)}</p>
          </div>
        </button>
      ` : '<div></div>'}

      <button type="button" class="btn-primary" data-close-dialog="case-study-modal" style="font-size: 0.75rem;">Close Case Study</button>

      ${nextStudy ? `
        <button type="button" class="cs-switch-btn" data-case-study="${escapeHtml(nextStudy.id)}" style="text-align: right;">
          <div>
            <span class="eyebrow" style="font-size: 0.6875rem; color: var(--text-subtle);">Next Project</span>
            <p style="font-size: 0.875rem; font-weight: 700; color: var(--text-heading);">${escapeHtml(nextStudy.title)}</p>
          </div>
          <div class="cs-switch-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </button>
      ` : '<div></div>'}
    </div>
  `;
}

function renderCaseStudy(studyId) {
  const study = caseStudiesData[studyId];
  if (!study) return;

  activeCaseStudyId = studyId;
  const order = ['jio-ev', 'pet-adoption', 'kyc-loans', 'jio-finance', 'smarter-finance', 'healthpole'];
  const curIdx = order.indexOf(studyId);
  const prevStudy = curIdx > 0 ? caseStudiesData[order[curIdx - 1]] : null;
  const nextStudy = curIdx < order.length - 1 ? caseStudiesData[order[curIdx + 1]] : null;

  const headerCat = document.getElementById('case-study-header-cat');
  if (headerCat) headerCat.textContent = study.category;

  const shareBadge = document.getElementById('share-copied-badge');
  if (shareBadge) shareBadge.hidden = true;

  const content = document.getElementById('case-study-modal-body');
  if (!content) return;

  const presentationSlides = Array.isArray(study.presentationImages)
    ? study.presentationImages
    : (study.presentationImage ? [study.presentationImage] : []);

  if (presentationSlides.length > 0) {
    content.classList.add('is-presentation');
    content.innerHTML = `
      <h1 id="case-study-title" class="visually-hidden">${escapeHtml(study.title)}</h1>
      <figure class="cs-presentation-figure">
        ${presentationSlides.map((imgSrc, idx) => `
          <img
            src="${escapeHtml(imgSrc)}"
            alt="${escapeHtml(study.title)} — Full Case Study Presentation${presentationSlides.length > 1 ? ` (Part ${idx + 1})` : ''}"
            class="cs-presentation-img"
            loading="${idx === 0 ? 'eager' : 'lazy'}"
            decoding="async"
          />
        `).join('')}
      </figure>
      ${renderCaseStudySwitcher(prevStudy, nextStudy, 'cs-presentation-footer')}
    `;
    openDialog('case-study-modal', `#case-study/${studyId}`);
    return;
  }

  content.classList.remove('is-presentation');

  content.innerHTML = `
    <!-- Hero Banner Section -->
    <div style="margin-bottom: 2.5rem;">
      <div class="cs-hero-meta">
        <span class="cs-dark-pill">${escapeHtml(study.category)}</span>
        <span class="cs-meta-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>${escapeHtml(study.duration)}</span>
        </span>
        <span class="cs-meta-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span>${escapeHtml(study.role)}</span>
        </span>
      </div>

      <h1 id="case-study-title" class="cs-title">${escapeHtml(study.title)}</h1>
      <p class="cs-subtitle">${escapeHtml(study.subtitle)}</p>

      <div class="cs-metrics-grid">
        ${study.metrics.map(m => `
          <div>
            <div class="cs-metric-val">${escapeHtml(m.value)}</div>
            <div class="cs-metric-lbl">${escapeHtml(m.label)}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Cover Image -->
    <figure class="cs-cover-figure">
      <img src="${escapeHtml(study.coverImage)}" alt="${escapeHtml(study.title)}" width="960" height="540" />
      <figcaption class="cs-cover-caption">High-Fidelity Interface System Designed by Ganesh Waghmale</figcaption>
    </figure>

    <!-- 15-Point Deep Dive Layout -->
    <div class="cs-sections-stack">

      <!-- 01 & 02: Overview & Business Context -->
      <div class="cs-grid-2 cs-divider-top">
        <div>
          <span class="eyebrow">01. Project Overview</span>
          <h2 class="cs-section-h3">Summary &amp; Scope</h2>
          <p class="cs-body-p">${escapeHtml(study.overview)}</p>
        </div>
        <div>
          <span class="eyebrow">02. Business Context</span>
          <h2 class="cs-section-h3">Market &amp; Objectives</h2>
          <p class="cs-body-p">${escapeHtml(study.businessContext)}</p>
        </div>
      </div>

      <!-- 03 & 04: Problem Statement & Project Goals -->
      <div class="cs-problem-box">
        <span class="eyebrow" style="color: #60A5FA;">03. Problem Statement</span>
        <h2 class="cs-problem-quote">"${escapeHtml(study.problemStatement)}"</h2>

        <div class="cs-goals-wrap">
          <span class="eyebrow" style="color: #60A5FA;">04. Project Goals</span>
          <div class="cs-grid-2" style="gap: 1rem; margin-top: 1rem;">
            ${study.projectGoals.map(goal => `
              <div class="cs-goal-card">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                <span>${escapeHtml(goal)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- 05 & 06: Role & Team Collaboration -->
      <div class="cs-grid-2">
        <div class="cs-soft-box">
          <span class="eyebrow">05. Role &amp; Responsibilities</span>
          <h2 class="cs-section-h3" style="font-size: 1.125rem;">${escapeHtml(study.role)}</h2>
          <ul class="cs-bullet-list">
            ${study.roleAndResponsibilities.map(item => `
              <li class="cs-bullet-item"><span class="cs-dot" aria-hidden="true"></span><span>${escapeHtml(item)}</span></li>
            `).join('')}
          </ul>
        </div>
        <div class="cs-soft-box">
          <span class="eyebrow">06. Team &amp; Collaboration</span>
          <h2 class="cs-section-h3" style="font-size: 1.125rem;">Cross-Functional Squad</h2>
          <ul class="cs-bullet-list">
            ${study.teamCollaboration.map(item => `
              <li class="cs-bullet-item"><span class="cs-dot cs-dot-dark" aria-hidden="true"></span><span>${escapeHtml(item)}</span></li>
            `).join('')}
          </ul>
        </div>
      </div>

      <!-- 07: Research & Discovery -->
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div>
          <span class="eyebrow">07. Research &amp; Discovery</span>
          <h2 class="cs-section-h3-lg">Uncovering True User Motivations</h2>
          <p class="cs-body-p" style="font-size: 0.875rem;">
            Research methodology combining qualitative interviews, contextual observations, and competitor benchmarks.
          </p>
        </div>

        <div class="cs-grid-3">
          ${study.researchAndDiscovery.methods.map((method, idx) => `
            <div class="cs-method-card">
              <span class="cs-method-label">Method 0${idx + 1}</span>
              <p class="cs-method-text">${escapeHtml(method)}</p>
            </div>
          `).join('')}
        </div>

        <div class="cs-grid-2" style="gap: 1rem;">
          ${study.researchAndDiscovery.userQuotes.map(q => `
            <div class="cs-quote-card">
              <div class="cs-quote-inner">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>
                <p class="cs-quote-body">"${escapeHtml(q.quote)}"</p>
              </div>
              <span class="cs-quote-author">— ${escapeHtml(q.author)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 08: User Pain Points -->
      <div>
        <span class="eyebrow">08. User Pain Points</span>
        <h2 class="cs-section-h3-lg" style="margin-bottom: 1.5rem;">Critical Friction Zones Identified</h2>
        <div class="cs-grid-3">
          ${study.userPainPoints.map((point, idx) => `
            <div class="cs-pain-card">
              <span class="cs-pain-tag">Friction 0${idx + 1}</span>
              <h3 class="cs-pain-title">${escapeHtml(point.title)}</h3>
              <p class="cs-pain-desc">${escapeHtml(point.desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 09: User Flows & Information Architecture -->
      <div class="cs-soft-box">
        <span class="eyebrow">09. Architecture &amp; Flow Design</span>
        <h2 class="cs-section-h3-lg">Streamlining Core Paths</h2>
        <p class="cs-body-p" style="margin-bottom: 1.5rem;">${escapeHtml(study.userFlowsAndIA.overview)}</p>
        <div class="cs-grid-3">
          ${study.userFlowsAndIA.keyDecisions.map((decision, idx) => `
            <div class="cs-decision-card">
              <span class="eyebrow">Decision 0${idx + 1}</span>
              <p style="font-size: 0.75rem; color: #334155; font-weight: 500; margin-top: 0.35rem; line-height: 1.5;">${escapeHtml(decision)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 10: Wireframes & Iterations -->
      <div>
        <span class="eyebrow">10. Wireframes &amp; Iterations</span>
        <h2 class="cs-section-h3-lg">Iterative Prototyping Rounds</h2>
        <p class="cs-body-p" style="font-size: 0.875rem; margin-bottom: 1.5rem;">${escapeHtml(study.wireframesAndIterations.overview)}</p>
        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          ${study.wireframesAndIterations.iterations.map((iter, idx) => `
            <div class="cs-iteration-row">
              <span class="cs-iteration-badge">V${idx + 1}</span>
              <span style="font-size: 0.875rem; color: #334155; font-weight: 500;">${escapeHtml(iter)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 11: Visual Design & Design System -->
      <div class="cs-soft-box" style="background-color: #FFFFFF; box-shadow: var(--shadow-2xs);">
        <span class="eyebrow">11. Visual Design &amp; Design System</span>
        <h2 class="cs-section-h3-lg" style="margin-bottom: 1.5rem;">Colors, Typography &amp; Component Tokens</h2>
        <div class="cs-grid-2">
          <div>
            <h3 class="eyebrow" style="color: var(--text-subtle); margin-bottom: 0.75rem;">Color Palette Tokens</h3>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem;">
              ${study.visualDesignSystem.colors.map(c => `
                <div class="cs-color-swatch-card">
                  <span class="cs-color-swatch" style="background-color: ${escapeHtml(c.hex)};" aria-hidden="true"></span>
                  <div>
                    <span style="display: block; font-size: 0.75rem; font-weight: 700; color: var(--text-heading);">${escapeHtml(c.name)}</span>
                    <span style="display: block; font-family: var(--font-mono); font-size: 0.625rem; color: var(--text-muted);">${escapeHtml(c.hex)}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div>
            <h3 class="eyebrow" style="color: var(--text-subtle); margin-bottom: 0.75rem;">Typography &amp; Standards</h3>
            <div style="padding: 1rem; border-radius: var(--radius-lg); background-color: var(--bg-subtle); border: 1px solid var(--border-light);">
              <p style="font-size: 0.75rem; color: #334155; font-weight: 500; line-height: 1.55;">
                ${escapeHtml(study.visualDesignSystem.typography)}
              </p>
              <div style="margin-top: 1rem; padding-top: 0.75rem; border-top: 1px solid var(--border-light); display: flex; flex-wrap: wrap; gap: 0.5rem;">
                ${study.visualDesignSystem.components.map(comp => `
                  <span class="cs-token-badge">${escapeHtml(comp)}</span>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 12: Final Solution & Key Screens -->
      <div>
        <span class="eyebrow">12. Final Solution &amp; Key Screens</span>
        <h2 class="cs-section-h3-lg" style="margin-bottom: 1.5rem;">Production-Ready Experience</h2>
        <div class="cs-grid-3" style="gap: 1.5rem;">
          ${study.finalSolutionKeyScreens.map((screen, idx) => `
            <div class="cs-screen-card">
              <div>
                <span class="cs-screen-num">0${idx + 1}</span>
                <h3 style="font-size: 1rem; font-weight: 700; color: var(--text-heading); margin-bottom: 0.5rem;">${escapeHtml(screen.title)}</h3>
                <p style="font-size: 0.75rem; color: var(--text-secondary); line-height: 1.55; margin-bottom: 1rem;">${escapeHtml(screen.description)}</p>
              </div>
              <div style="padding-top: 0.75rem; border-top: 1px solid rgba(226, 232, 240, 0.85);">
                <span class="eyebrow" style="font-size: 0.625rem; color: var(--text-subtle); margin-bottom: 0.375rem;">Key Features</span>
                <ul style="display: flex; flex-direction: column; gap: 0.25rem;">
                  ${screen.features.map(feat => `
                    <li style="font-size: 0.75rem; color: #334155; display: flex; align-items: center; gap: 0.375rem;">
                      <span style="width: 0.25rem; height: 0.25rem; border-radius: 9999px; background-color: #3B82F6;" aria-hidden="true"></span>
                      <span>${escapeHtml(feat)}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 13: Usability Validation -->
      <div class="cs-validation-box">
        <span class="eyebrow" style="color: var(--accent-blue-hover);">13. Usability Validation</span>
        <h2 class="cs-section-h3-lg">Evidence-Based Testing Results</h2>
        <p class="cs-body-p" style="font-size: 0.875rem; margin-bottom: 1.5rem;">${escapeHtml(study.usabilityValidation.testingMethod)}</p>

        <div class="cs-grid-2" style="gap: 1rem; margin-bottom: 1.5rem;">
          <div class="cs-validation-stat">
            <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: 700; color: var(--text-subtle);">Testing Cohort</span>
            <p style="font-size: 0.875rem; font-weight: 600; color: #1E293B; margin-top: 0.25rem;">${escapeHtml(study.usabilityValidation.sampleSize)}</p>
          </div>
          <div class="cs-validation-stat">
            <span style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: 700; color: var(--text-subtle);">Validation Rate</span>
            <p style="font-size: 1rem; font-weight: 700; color: var(--emerald-dark); margin-top: 0.25rem;">${escapeHtml(study.usabilityValidation.successRate)}</p>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          ${study.usabilityValidation.keyFindings.map(finding => `
            <div class="cs-finding-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" style="flex-shrink: 0;" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              <span>${escapeHtml(finding)}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 14: Outcomes & Learnings -->
      <div class="cs-grid-2">
        <div class="cs-soft-box" style="background-color: #FFFFFF; box-shadow: var(--shadow-2xs);">
          <span class="eyebrow">14. Outcomes &amp; Business Impact</span>
          <h2 class="cs-section-h3" style="font-size: 1.125rem;">Measurable Results</h2>
          <ul class="cs-bullet-list">
            ${study.outcomesAndLearnings.businessImpact.map(impact => `
              <li class="cs-bullet-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" style="flex-shrink: 0; margin-top: 2px;" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                <span>${escapeHtml(impact)}</span>
              </li>
            `).join('')}
          </ul>
        </div>
        <div class="cs-soft-box" style="background-color: #FFFFFF; box-shadow: var(--shadow-2xs);">
          <span class="eyebrow">Designer Reflection</span>
          <h2 class="cs-section-h3" style="font-size: 1.125rem;">Key Learnings</h2>
          <ul class="cs-bullet-list">
            ${study.outcomesAndLearnings.designerLearnings.map(learning => `
              <li class="cs-bullet-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" style="flex-shrink: 0; margin-top: 2px;" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>
                <span>${escapeHtml(learning)}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      </div>

      <!-- 15: Next Steps -->
      <div class="cs-soft-box">
        <span class="eyebrow">15. Future Roadmap &amp; Next Steps</span>
        <h2 class="cs-section-h3" style="font-size: 1.125rem;">Continuous Evolution</h2>
        <div class="cs-grid-2" style="gap: 0.75rem;">
          ${study.nextSteps.map(step => `
            <div style="padding: 0.875rem; border-radius: var(--radius-md); background-color: #FFFFFF; border: 1px solid var(--border-light); font-size: 0.75rem; font-weight: 500; color: #334155; display: flex; align-items: center; gap: 0.5rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" stroke-width="2" style="flex-shrink: 0;" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
              <span>${escapeHtml(step)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Bottom Project Switcher -->
    ${renderCaseStudySwitcher(prevStudy, nextStudy)}
  `;

  openDialog('case-study-modal', `#case-study/${studyId}`);
}

// ==========================================================================
// Copy to Clipboard (Modern Clipboard API + Fallback + Status Live Region)
// ==========================================================================

const copyTimers = new WeakMap();
let lastCopyMessage = '';

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return legacyCopy(text);
  }
}

async function handleCopyEmailButton(button) {
  const targetId = button.getAttribute('data-copy-target');
  const target = targetId ? document.getElementById(targetId) : null;
  const text = target ? target.textContent.trim() : PERSONAL_EMAIL;
  const ok = await writeClipboard(text);

  const labelEl = button.querySelector('.copy-btn-label');
  const defaultLabel = button.getAttribute('data-default-label') || 'Copy';
  const statusEl = document.querySelector(`[data-copy-status="${targetId}"]`);

  clearTimeout(copyTimers.get(button));

  if (labelEl) {
    labelEl.textContent = ok
      ? (defaultLabel === 'Email Me' ? 'Email Copied!' : 'Copied')
      : 'Copy failed';
  }
  button.style.color = ok ? 'var(--emerald-dark)' : 'var(--danger)';

  if (statusEl) {
    let msg = ok ? 'Email copied to clipboard' : 'Copy failed';
    if (msg === lastCopyMessage) msg += '\u00A0';
    lastCopyMessage = msg;
    statusEl.textContent = '';
    requestAnimationFrame(() => {
      statusEl.textContent = msg;
    });
  }

  copyTimers.set(button, setTimeout(() => {
    if (labelEl) labelEl.textContent = defaultLabel;
    button.style.color = '';
    if (statusEl) statusEl.textContent = '';
  }, 2200));
}

// ==========================================================================
// Accessible Form Validation (:user-invalid + ARIA Sync + Fallback)
// ==========================================================================

function setupFormValidation() {
  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap();

  const updateControlState = (el, forceInvalid = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const valid = el.validity.valid;
    const isUserInvalid = supportsUserInvalid ? el.matches(':user-invalid') : (forceInvalid && !valid);

    if (supportsUserInvalid) {
      el.setAttribute('aria-invalid', isUserInvalid ? 'true' : 'false');
      linkError(el, isUserInvalid);
    } else {
      const showErr = !valid && (forceInvalid || dirtyState.get(el)?.hasBlurred);
      el.classList.toggle('user-invalid-fallback', showErr);
      el.classList.toggle('user-valid-fallback', valid && (forceInvalid || dirtyState.get(el)?.hasInteracted));
      el.setAttribute('aria-invalid', showErr ? 'true' : 'false');
      linkError(el, showErr);
    }
  };

  document.querySelectorAll('input, select, textarea').forEach((el) => {
    el.setAttribute('aria-invalid', 'false');
  });

  document.addEventListener('blur', (e) => {
    const el = e.target;
    if (!el.matches?.('input, select, textarea')) return;
    if (!supportsUserInvalid) {
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(el, state);
      if (state.hasInteracted) updateControlState(el);
    } else {
      updateControlState(el);
    }
  }, true);

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (!el.matches?.('input, select, textarea')) return;
    if (!supportsUserInvalid) {
      const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(el, state);
      if (state.hasBlurred) updateControlState(el);
    } else if (el.hasAttribute('aria-invalid')) {
      updateControlState(el);
    }
  });

  document.addEventListener('reset', (e) => {
    const form = e.target;
    if (!form?.elements) return;
    setTimeout(() => {
      for (const el of form.elements) {
        dirtyState.delete(el);
        el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
        if (el.matches?.('input, select, textarea')) {
          el.setAttribute('aria-invalid', 'false');
          linkError(el, false);
        }
      }
    });
  }, true);

  const validateAndSubmit = (form, onValid) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;
      for (const el of form.elements) {
        if (!el.matches?.('input, select, textarea')) continue;
        if (!el.checkValidity()) {
          if (!firstInvalid) firstInvalid = el;
          if (!supportsUserInvalid) {
            dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
          }
          updateControlState(el, true);
        } else {
          updateControlState(el, false);
        }
      }
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      onValid(form);
    });
  };

  // Quick Connect Modal Form
  const connectForm = document.getElementById('connect-form');
  if (connectForm) {
    validateAndSubmit(connectForm, (form) => {
      const name = document.getElementById('conn-name').value.trim();
      const email = document.getElementById('conn-email').value.trim();
      const message = document.getElementById('conn-message').value.trim();
      const submitLabel = document.getElementById('conn-submit-label');

      if (submitLabel) submitLabel.textContent = 'Preparing email client...';

      const mailtoUrl = `mailto:${PERSONAL_EMAIL}?subject=${encodeURIComponent(
        `Project Collaboration from ${name}`
      )}&body=${encodeURIComponent(
        `Hi Ganesh,\n\nName: ${name}\nEmail: ${email}\n\n${message}`
      )}`;

      setTimeout(() => {
        window.open(mailtoUrl, '_blank');
        if (submitLabel) submitLabel.textContent = 'Message client opened!';
        setTimeout(() => {
          if (submitLabel) submitLabel.textContent = 'Send Direct Note';
          form.reset();
          closeDialog('connect-modal');
        }, 600);
      }, 350);
    });
  }
}

// ==========================================================================
// Navigation, Scroll Spy, and Event Delegation
// ==========================================================================

function setMobileMenuOpen(open) {
  const drawer = document.getElementById('mobile-drawer');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const iconOpen = document.getElementById('mobile-menu-icon-open');
  const iconClose = document.getElementById('mobile-menu-icon-close');
  if (!drawer || !toggleBtn) return;

  drawer.classList.toggle('open', open);
  toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  toggleBtn.setAttribute('aria-label', open ? 'Close Menu' : 'Open Menu');
  if (iconOpen) iconOpen.hidden = open;
  if (iconClose) iconClose.hidden = !open;
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  }
}

function handleScrollSpy() {
  const navbar = document.getElementById('top-nav');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }

  const sections = ['home', 'about', 'case-studies', 'process', 'services', 'contact'];
  const scrollPosition = window.scrollY + 180;
  let activeId = 'home';

  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i]);
    if (el && scrollPosition >= el.offsetTop) {
      activeId = sections[i];
      break;
    }
  }

  document.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === `#${activeId}`);
  });
}

function handleHashDeepLink() {
  const hash = window.location.hash;
  if (hash.startsWith('#case-study/')) {
    const studyId = hash.replace('#case-study/', '');
    if (caseStudiesData[studyId]) {
      renderCaseStudy(studyId);
    }
  } else if (hash === '#resume') {
    openDialog('resume-modal');
  } else if (hash === '#about-details') {
    openDialog('about-modal');
  }
}

function setupEventListeners() {
  // Delegated click handler for clean markup (zero inline onclick)
  document.addEventListener('click', (e) => {
    const scrollEl = e.target.closest('[data-scroll-target]');
    if (scrollEl) {
      e.preventDefault();
      scrollToSection(scrollEl.getAttribute('data-scroll-target'));
      return;
    }

    const openBtn = e.target.closest('[data-open-dialog]');
    if (openBtn) {
      setMobileMenuOpen(false);
      openDialog(
        openBtn.getAttribute('data-open-dialog'),
        openBtn.getAttribute('data-hash') || undefined
      );
      return;
    }

    const closeBtn = e.target.closest('[data-close-dialog]');
    if (closeBtn) {
      closeDialog(closeBtn.getAttribute('data-close-dialog'));
      return;
    }

    const caseBtn = e.target.closest('[data-case-study]');
    if (caseBtn) {
      e.stopPropagation();
      renderCaseStudy(caseBtn.getAttribute('data-case-study'));
      return;
    }

    const caseCard = e.target.closest('[data-case-study-card]');
    if (caseCard) {
      renderCaseStudy(caseCard.getAttribute('data-case-study-card'));
      return;
    }

    const copyBtn = e.target.closest('.copy-email-btn');
    if (copyBtn) {
      handleCopyEmailButton(copyBtn);
    }

    if (e.target.closest('#mobile-drawer a')) {
      setMobileMenuOpen(false);
    }
  });

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const drawer = document.getElementById('mobile-drawer');
      const isOpen = drawer ? drawer.classList.contains('open') : false;
      setMobileMenuOpen(!isOpen);
    });
  }

  // About Modal -> Connect Modal transition
  const aboutConnectCta = document.getElementById('about-connect-cta');
  if (aboutConnectCta) {
    aboutConnectCta.addEventListener('click', () => {
      closeDialog('about-modal');
      openDialog('connect-modal');
    });
  }

  // Case Study Share Link
  const shareBtn = document.getElementById('case-study-share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      if (!activeCaseStudyId) return;
      const base = window.location.origin !== 'null'
        ? window.location.origin + window.location.pathname
        : window.location.href.split('#')[0];
      await writeClipboard(`${base}#case-study/${activeCaseStudyId}`);
      const badge = document.getElementById('share-copied-badge');
      if (badge) {
        badge.hidden = false;
        clearTimeout(shareBadgeTimer);
        shareBadgeTimer = setTimeout(() => {
          badge.hidden = true;
        }, 2000);
      }
    });
  }

  // Resume Print fallback
  const printBtn = document.getElementById('resume-print-btn');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  // Scroll to Top
  const topBtn = document.getElementById('scroll-to-top-btn');
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', handleScrollSpy, { passive: true });
  window.addEventListener('hashchange', handleHashDeepLink);
}

function setupHeroIntroAnimation() {
  const hero = document.getElementById('home');
  if (!hero) return;

  setTimeout(() => {
    hero.classList.add('hero-animated');
  }, 2000);
}

// ==========================================================================
// Initialize App
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  setupHeroIntroAnimation();
  setupDialogs();
  setupFormValidation();
  setupEventListeners();
  handleScrollSpy();
  handleHashDeepLink();
});
