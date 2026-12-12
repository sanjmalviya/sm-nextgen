// Centralized official SM NextGen website data & content architecture
// Keeps Growth Services, Growth OS, and the 6-Step Methodology clearly separated.

export const BRAND = {
  name: "SM NextGen",
  tagline: "Your Complete Business Growth Partner.",
  signature: "Build stronger brands. Create smarter systems. Grow better businesses.",
  positioning:
    "We bring business strategy, marketing and technology together to help businesses attract the right customers, improve conversions and build stronger systems for sustainable growth.",
  heroSummary:
    "SM NextGen brings strategy, marketing, technology and AI together to help businesses attract the right customers, convert more opportunities and build stronger growth systems.",
  email: "info@smnextgen.com",
  phone: "+91 70735 38077",
  phoneHref: "tel:+917073538077",
  location: "Udaipur, Rajasthan, India",
  whatsappUrl:
    "https://wa.me/917073538077?text=" +
    encodeURIComponent(
      "Hi SM NextGen Leadership, I would like to discuss a strategic growth partnership."
    ),
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/109211431" },
    { label: "Instagram", href: "https://www.instagram.com/smnextgen/" },
    { label: "YouTube", href: "https://www.youtube.com/@smnextgen" },
  ],
};

// Connected Growth Journey & 4 Operating Dimensions (Section 5)
export const GROWTH_JOURNEY = [
  "Strategy",
  "Brand",
  "Demand",
  "Leads",
  "Conversion",
  "Sales",
  "Revenue",
  "Scale",
];

export const OPERATING_DIMENSIONS = [
  {
    code: "ATTRACT",
    desc: "Reach high-intent audiences through search, brand authority, and structured demand channels.",
  },
  {
    code: "CONVERT",
    desc: "Turn visitor interest into qualified enquiries through clear digital experiences and funnels.",
  },
  {
    code: "RETAIN",
    desc: "Strengthen customer follow-up, communication workflows, and repeat engagement.",
  },
  {
    code: "MEASURE & OPTIMIZE",
    desc: "Connect marketing, leads, and business outcomes so every improvement is grounded in data.",
  },
];

// Official Six Capability Pillars (EXACT Section 5 Names)
export const CAPABILITY_PILLARS = [
  {
    slug: "growth-strategy-positioning",
    navLabel: "Growth Strategy & Positioning",
    title: "Growth Strategy & Positioning",
    shortTitle: "Growth Strategy & Positioning",
    iconKey: "target",
    nodeLabel: "Foundation",
    shortDesc: "Build a clear direction before investing in execution.",
    longDesc:
      "Understand your market, define your ideal customers and build a stronger position before investing in scale.",
    menuSummary: "Market positioning, ICP definition & commercial models",
    dashKey: "strategy",
    image: "/images/Business Growth Team Meeting.png",
    challenges: [
      "Unclear differentiation causing prospects to compare purely on price.",
      "Marketing campaigns launched without aligning target segments, offer structure, or margins.",
      "Fragmented priorities across sales, branding, and technology investments.",
    ],
    approach:
      "We evaluate your business model, ideal customer profile, competitive landscape, and commercial economics before building an actionable roadmap.",
    services: [
      {
        name: "Brand Strategy & Positioning",
        href: "/services/brand-strategy-positioning",
      },
      {
        name: "Market & Competitor Research",
        href: "/services/brand-strategy-positioning",
      },
      {
        name: "Customer & Offer Strategy",
        href: "/services/sales-funnel-conversion",
      },
      {
        name: "Growth Audits & Roadmaps",
        href: "/how-we-grow/growth-diagnostic",
      },
      {
        name: "Financial & Commercial Planning",
        href: "/services/financial-consulting-advisory",
      },
    ],
    deliverables: [
      "Ideal Customer Profile (ICP) & buyer intent map",
      "Competitive positioning & value proposition framework",
      "Commercial offer & messaging architecture",
      "Prioritized 90-day growth execution roadmap",
    ],
    suitableFor: [
      "Growing SMEs preparing to enter new markets or raise average deal value",
      "Established businesses experiencing plateaued demand or margin pressure",
      "Ambitious startups validating go-to-market positioning",
    ],
    pills: [
      "Business Growth Strategy",
      "Market & Competitor Research",
      "Brand Positioning",
      "Customer & Offer Strategy",
      "Growth Audits & Roadmaps",
    ],
    faqs: [
      {
        q: "Why start with strategy before running ads or building a website?",
        a: "Execution amplifies whatever direction you choose. Clarifying who you serve, what differentiates your offer, and how enquiries convert ensures marketing and technology investments work together.",
      },
      {
        q: "Can strategy work alongside our internal team?",
        a: "Yes. Deliverables are structured so either your internal team or SM NextGen's execution teams can implement immediately.",
      },
    ],
  },
  {
    slug: "marketing-demand-generation",
    navLabel: "Marketing & Demand Generation",
    title: "Marketing & Demand Generation",
    shortTitle: "Marketing & Demand Generation",
    iconKey: "mega",
    nodeLabel: "Acquisition",
    shortDesc: "Attract the right audience and create consistent demand.",
    longDesc:
      "Reach the right customers through search, paid media, social, content and direct messaging, all tied to one business objective.",
    menuSummary: "Local SEO, performance media & customer acquisition",
    dashKey: "marketing",
    image: "/images/Collaborative Strategy Meeting with Analytics.png",
    challenges: [
      "Ad spend generating clicks or likes without qualified commercial enquiries.",
      "Low visibility on Google Search and Google Maps when high-intent buyers search locally.",
      "Inconsistent content and channel silos with no shared demand strategy.",
    ],
    approach:
      "We align search optimization, paid acquisition, content communication, and lifecycle messaging around buyer intent and unit economics.",
    services: [
      {
        name: "Search Engine Optimization (SEO)",
        href: "/services/search-engine-optimization-seo",
      },
      {
        name: "Performance Advertising",
        href: "/services/performance-advertising",
      },
      {
        name: "Social Media Marketing",
        href: "/services/social-media-marketing",
      },
      {
        name: "Content Marketing",
        href: "/services/content-marketing",
      },
      {
        name: "Lead Generation Systems",
        href: "/services/lead-generation-systems",
      },
      {
        name: "Email & WhatsApp Marketing",
        href: "/services/email-marketing-automation",
      },
    ],
    deliverables: [
      "Technical SEO & local search visibility architecture",
      "Intent-mapped Google & Meta performance campaigns",
      "Editorial & educational content calendar",
      "Connected lead capture and campaign tracking links",
    ],
    suitableFor: [
      "Service businesses, clinics, and hospitality brands seeking predictable inbound enquiries",
      "D2C and B2B companies looking to improve lead quality and acquisition efficiency",
      "Growing brands unifying organic search, social storytelling, and paid media",
    ],
    pills: [
      "Search Engine Optimization",
      "Performance Marketing",
      "Social Media Marketing",
      "Content Marketing",
      "Lead Generation",
      "Email & WhatsApp Marketing",
    ],
    faqs: [
      {
        q: "Do you guarantee specific search rankings or ROAS?",
        a: "No responsible partner should guarantee algorithm rankings or paid media returns. We focus on sound technical foundations, audience precision, transparent tracking, and continuous optimization.",
      },
      {
        q: "How does demand generation connect to our website and CRM?",
        a: "Every campaign is paired with tracked landing experiences and fast enquiry capture so demand translates into measurable conversations.",
      },
    ],
  },
  {
    slug: "conversion-digital-experience",
    navLabel: "Conversion & Digital Experience",
    title: "Conversion & Digital Experience",
    shortTitle: "Conversion & Digital Experience",
    iconKey: "browser",
    nodeLabel: "Experience",
    shortDesc:
      "Create experiences that communicate value and turn interest into action.",
    longDesc:
      "Build the brand, website, landing funnels and customer journeys that explain your value clearly and close the gap between enquiries and sales.",
    menuSummary: "Web platforms, funnels, CRO & digital journeys",
    dashKey: "digital-experience",
    image: "/images/Responsive Architecture Website Workspace.png",
    challenges: [
      "Websites that attract visitors but fail to explain value or prompt enquiries.",
      "Slow mobile experiences, cluttered navigation, and high form or checkout drop-off.",
      "Leads arriving without structured follow-up, qualification, or pipeline visibility.",
    ],
    approach:
      "We pair clear messaging and UI/UX engineering with fast modern web architectures, focused conversion funnels, and structured enquiry flows.",
    services: [
      {
        name: "Website Design & Development",
        href: "/services/website-development",
      },
      {
        name: "Funnel & Landing Page Development",
        href: "/services/funnel-landing-page-development",
      },
      {
        name: "E-Commerce Development",
        href: "/services/e-commerce-development",
      },
      {
        name: "UI/UX & Product Design",
        href: "/services/ui-ux-product-design",
      },
      {
        name: "Sales Funnel & Conversion Strategy",
        href: "/services/sales-funnel-conversion",
      },
      {
        name: "Web & Mobile App Development",
        href: "/services/web-app-development",
      },
    ],
    deliverables: [
      "Responsive, accessible modern web & e-commerce platforms",
      "Dedicated campaign landing pages and enquiry funnels",
      "UX audit and friction-removal recommendations",
      "Structured lead capture & instant WhatsApp/CRM handoff",
    ],
    suitableFor: [
      "Businesses driving paid or organic traffic to an outdated website",
      "E-commerce & D2C stores losing buyers between product view and checkout",
      "High-consideration service brands needing clearer trust & enquiry flows",
    ],
    pills: [
      "Website Design & Development",
      "Landing Pages & Funnels",
      "E-commerce Development",
      "UI/UX Design",
      "Conversion Optimization",
      "Sales Funnel Systems",
    ],
    faqs: [
      {
        q: "Can you improve our existing website without rebuilding everything?",
        a: "Yes. Depending on diagnostic findings, we either optimize existing landing journeys and conversion flows or engineer a clean modern platform where needed.",
      },
      {
        q: "Do your builds support mobile-first speed and accessibility?",
        a: "Yes. Every digital experience is engineered with semantic HTML, keyboard navigation, responsive layouts, and Core Web Vitals discipline.",
      },
    ],
  },
  {
    slug: "ai-business-automation",
    navLabel: "AI & Business Automation",
    title: "AI & Business Automation",
    shortTitle: "AI & Business Automation",
    iconKey: "cog",
    nodeLabel: "Automation",
    shortDesc: "Make business processes smarter, faster and more efficient.",
    longDesc:
      "Reduce repetitive manual work and respond to customers faster with AI workflows, messaging automation and connected CRM processes.",
    menuSummary: "WhatsApp workflows, AI assistants & CRM intake",
    dashKey: "automation",
    image: "/images/Futuristic Workflow Automation Desk.png",
    challenges: [
      "Enquiries sitting unanswered for hours while prospects move on to competitors.",
      "Team members manually copying lead details across forms, spreadsheets, and WhatsApp.",
      "Disconnected customer support and follow-up reminders causing dropped opportunities.",
    ],
    approach:
      "We map practical operational bottlenecks first, then connect reliable APIs, WhatsApp workflows, CRM routing, and responsible AI assistance.",
    services: [
      {
        name: "AI Business Automation Systems",
        href: "/services/ai-business-automation-systems",
      },
      {
        name: "WhatsApp Automation Systems",
        href: "/services/whatsapp-automation-systems",
      },
      {
        name: "AI Chatbots & Conversational AI",
        href: "/services/ai-chatbots-conversational-ai",
      },
      {
        name: "AI Lead Generation Systems",
        href: "/services/ai-lead-generation-systems",
      },
      {
        name: "Automation & CRM Integration",
        href: "/services/automation-integration",
      },
      {
        name: "Custom AI Tools & Integrations",
        href: "/services/custom-ai-tools-integrations",
      },
    ],
    deliverables: [
      "Instant enquiry acknowledgement and lead qualification flows",
      "WhatsApp & email lifecycle follow-up sequences",
      "CRM pipeline synchronization and automated task routing",
      "Custom internal workflow tools with human-in-the-loop oversight",
    ],
    suitableFor: [
      "Teams handling high volumes of repetitive customer questions or bookings",
      "Sales teams losing leads due to slow manual follow-up",
      "Businesses adopting AI practically without breaking data privacy or reliability",
    ],
    pills: [
      "AI Business Workflows",
      "WhatsApp Automation",
      "AI Chatbots",
      "Lead Routing & Qualification",
      "CRM Automation",
      "Workflow Integrations",
    ],
    faqs: [
      {
        q: "Will AI replace human conversations in our sales process?",
        a: "No. We design automation to handle repetitive triage, instant responses, and scheduling so your team can focus on high-value human conversations.",
      },
      {
        q: "How do you handle customer data privacy in AI workflows?",
        a: "Customer data remains under your ownership with clear consent boundaries and strict minimization principles.",
      },
    ],
  },
  {
    slug: "data-intelligence",
    navLabel: "Data & Intelligence",
    title: "Data & Intelligence",
    shortTitle: "Data & Intelligence",
    iconKey: "chart",
    nodeLabel: "Intelligence",
    shortDesc: "Turn business information into clearer growth decisions.",
    longDesc:
      "Connect marketing spend, lead pipelines, conversion stages and revenue signals so you can see what works and where to invest next.",
    menuSummary: "Unit economics, attribution & BI reporting",
    dashKey: "intelligence",
    image: "/images/Analytics Meeting in a Modern Office.png",
    challenges: [
      "Multiple dashboards showing vanity metrics without clarifying true acquisition cost.",
      "Leadership unable to trace which channels produced actual closed revenue.",
      "Manual spreadsheet reporting delaying monthly strategic decisions.",
    ],
    approach:
      "We establish clean event tracking, UTM hygiene, funnel stage visibility, and unified performance views tailored to decision-makers.",
    services: [
      {
        name: "AI Data Analytics & Business Intelligence",
        href: "/services/ai-data-analytics-business-intelligence",
      },
      {
        name: "Attribution & Tracking Setup",
        href: "/tools",
      },
      {
        name: "CAC & ROAS Economics Modeling",
        href: "/tools",
      },
      {
        name: "Funnel Performance Reporting",
        href: "/services/sales-funnel-conversion",
      },
    ],
    deliverables: [
      "Clean analytics & conversion event instrumentation",
      "Channel attribution & UTM tracking standards",
      "Executive performance summaries connecting spend to enquiries",
      "Customer acquisition & funnel bottleneck diagnostics",
    ],
    suitableFor: [
      "Businesses investing across multiple channels seeking clear ROI accountability",
      "Founders and leadership teams replacing fragmented spreadsheets",
      "Marketing teams optimizing budget allocation across search, social, and paid ads",
    ],
    pills: [
      "Marketing Analytics",
      "Performance Dashboards",
      "ROI & ROAS Tracking",
      "Customer Acquisition Analysis",
      "Attribution & Reporting",
      "Business Intelligence",
    ],
    faqs: [
      {
        q: "Do we need enterprise BI software to start?",
        a: "No. We start with clean tracking fundamentals and build reporting views proportionate to your data maturity and decision needs.",
      },
      {
        q: "Do you show live numbers on your public website?",
        a: "All dashboard visuals on our marketing pages are clearly labelled illustrative examples unless connected to a client's own verified data.",
      },
    ],
  },
  {
    slug: "business-operations-support",
    navLabel: "Business Operations & Support",
    title: "Business Operations & Support",
    shortTitle: "Business Operations & Support",
    iconKey: "shield",
    nodeLabel: "Operations",
    shortDesc: "Support for the operational foundations behind your growth.",
    longDesc:
      "Where relevant, we support business setup, GST, accounting, trademark and compliance requirements through qualified professionals and partners.",
    menuSummary: "Setup, GST, accounting & compliance coordination",
    dashKey: "operations",
    image: "/images/Collaborative Office Strategy Meeting.png",
    challenges: [
      "Founders managing disconnected vendors for company setup, compliance, and digital growth.",
      "Operational paperwork and compliance delays slowing commercial launches.",
      "Lack of coordination between financial visibility and growth planning.",
    ],
    approach:
      "We coordinate foundational operational support alongside your growth roadmap, working with qualified professionals and regulated partners where applicable.",
    services: [
      {
        name: "Business Setup & Registration",
        href: "/services/business-registration-services",
      },
      {
        name: "GST & Tax Coordination",
        href: "/services/gst-services",
      },
      {
        name: "Accounting & Bookkeeping Support",
        href: "/services/accounting-bookkeeping",
      },
      {
        name: "Business Compliance Management",
        href: "/services/business-compliance-management",
      },
      {
        name: "Trademark & IP Coordination",
        href: "/services/trademark-intellectual-property",
      },
      {
        name: "Website Maintenance & Support",
        href: "/services/website-maintenance-support",
      },
    ],
    deliverables: [
      "Coordinated documentation & compliance workflows",
      "Ongoing website & technical maintenance support",
      "Partner-assisted financial & regulatory filings (via qualified professionals)",
      "Operational readiness aligned with commercial growth stages",
    ],
    suitableFor: [
      "New ventures and SMEs formalizing operations alongside market launch",
      "Growing businesses wanting aligned advisory without fragmented vendor handoffs",
      "Organizations seeking ongoing digital & operational maintenance",
    ],
    pills: [
      "Business Setup",
      "GST Coordination",
      "Accounting Support",
      "Compliance & Registration",
      "Technical Maintenance",
    ],
    faqs: [
      {
        q: "Who handles regulated tax, legal, or statutory filings?",
        a: "Regulated services such as statutory filings, legal opinions, and formal accounting certifications are handled through qualified professionals and partners.",
      },
      {
        q: "Can we engage SM NextGen for operations support alongside growth services?",
        a: "Yes. We coordinate foundational operations support where it complements your broader business growth roadmap.",
      },
    ],
  },
];

// Official Six-Step Methodology (Discover -> Diagnose -> Strategize -> Build -> Optimize -> Scale)
export const METHODOLOGY_STAGES = [
  {
    num: "01",
    name: "Discover",
    headline: "Understand where your business really stands",
    shortDesc: "Understand your business, customers, market and objectives.",
    focus: "Business model, customer profile, market and goals.",
    iconKey: "search",
    objective:
      "Gain an unfiltered view of your commercial goals, customer reality, offers, and existing growth stack.",
    activities: [
      "Stakeholder & leadership alignment conversations",
      "Customer journey & buying decision review",
      "Existing digital, marketing, and CRM stack audit",
      "Competitive positioning & market landscape scan",
    ],
    inputs: "Business goals, current marketing channels, offer details, website & customer feedback.",
    outputs: "Baseline business context brief & discovery findings.",
    nextRelation: "Feeds factual context directly into Diagnose so bottlenecks are measured accurately.",
  },
  {
    num: "02",
    name: "Diagnose",
    headline: "Find what is holding growth back",
    shortDesc:
      "Identify the bottlenecks affecting acquisition, conversions, sales and operations.",
    focus: "Growth gaps, performance and opportunities.",
    iconKey: "pulse",
    objective:
      "Pinpoint exactly where traffic, leads, conversion momentum, or team time are leaking.",
    activities: [
      "Funnel conversion & messaging clarity evaluation",
      "Search, local visibility & channel efficiency analysis",
      "Lead response time & follow-up process review",
      "Prioritization of high-leverage vs low-impact issues",
    ],
    inputs: "Discovery findings, analytics access, enquiry workflows, and profile telemetry.",
    outputs: "Prioritized Bottleneck & Growth Diagnostic Report.",
    nextRelation: "Informs Strategize so every initiative targets a real constraint.",
  },
  {
    num: "03",
    name: "Strategize",
    headline: "Turn opportunities into a clear roadmap",
    shortDesc:
      "Create a prioritized roadmap based on business objectives and available resources.",
    focus: "Strategy, priorities and execution planning.",
    iconKey: "target",
    objective:
      "Design an integrated, sequenced plan across strategy, marketing, digital experience, and automation.",
    activities: [
      "Positioning, messaging & offer refinement",
      "Channel & conversion architecture design",
      "Automation & tracking blueprint definition",
      "Sequenced sprint & capability resource planning",
    ],
    inputs: "Diagnostic findings, commercial targets, team bandwidth, and budget parameters.",
    outputs: "Connected Growth Roadmap & Execution Blueprint.",
    nextRelation: "Guides Build so creative, engineering, and demand teams execute from one plan.",
  },
  {
    num: "04",
    name: "Build",
    headline: "Put the strategy into action",
    shortDesc:
      "Implement the right combination of marketing, branding, technology and automation.",
    focus: "Development, implementation and execution.",
    iconKey: "cog",
    objective:
      "Ship connected assets, campaigns, conversion systems, and automation workflows without siloed handoffs.",
    activities: [
      "Brand visuals, copy & high-converting web/landing builds",
      "SEO, local visibility & performance campaign setup",
      "WhatsApp, CRM & AI enquiry workflow implementation",
      "Analytics & attribution event instrumentation",
    ],
    inputs: "Approved Growth Roadmap, brand assets, technical access, and campaign briefs.",
    outputs: "Operational growth systems, live campaigns, and connected tracking.",
    nextRelation: "Generates live market signals for Optimize to measure and refine.",
  },
  {
    num: "05",
    name: "Optimize",
    headline: "Improve what the numbers show",
    shortDesc:
      "Evaluate performance and improve the systems that drive progress.",
    focus: "Measurement, analysis and continuous improvement.",
    iconKey: "trend",
    objective:
      "Refine conversion paths, creative communication, targeting, and follow-up speed based on observed evidence.",
    activities: [
      "Enquiry quality & funnel drop-off review",
      "Landing page & messaging iteration",
      "Channel budget & acquisition cost calibration",
      "Automation workflow refinement",
    ],
    inputs: "Live performance signals, enquiry outcomes, conversion telemetry, and user feedback.",
    outputs: "Validated system improvements & higher funnel efficiency.",
    nextRelation: "Proves what works reliably before Scale expands investment.",
  },
  {
    num: "06",
    name: "Scale",
    headline: "Grow on what already works",
    shortDesc:
      "Strengthen successful processes and expand growth opportunities.",
    focus: "Systems, efficiency and sustainable expansion.",
    iconKey: "rocket",
    objective:
      "Expand validated demand channels, digital systems, and operational capacity without breaking unit economics.",
    activities: [
      "Scaling proven acquisition & content engines",
      "Expanding multi-service or regional visibility",
      "Deepening automation & reporting sophistication",
      "Periodic executive strategic reviews",
    ],
    inputs: "Validated conversion unit economics, repeatable workflows, and operational readiness.",
    outputs: "Compounding, sustainable business growth systems.",
    nextRelation: "Loops back into ongoing Discover & Optimize cycles as the business evolves.",
  },
];

// Industries Evaluated (Section 6D — 8 verticals, honest positioning)
export const INDUSTRIES_LIST = [
  {
    id: "b2b-saas",
    name: "B2B & SaaS",
    desc: "Predictable demand, clear positioning, and efficient lead-to-customer journeys.",
    iconKey: "layers",
    image: "/images/Collaborative Modern Startup Office.png",
    challenges:
      "Complex product value propositions, longer buying cycles, and disconnected sales handoffs.",
    focus: [
      "ICP & category positioning",
      "High-intent search authority",
      "Qualified CRM workflows",
    ],
  },
  {
    id: "d2c-ecommerce",
    name: "D2C & E-commerce",
    desc: "Conversion-ready storefronts, customer acquisition, and retention flows.",
    iconKey: "cart",
    image: "/images/Earthy Spa Skincare Collection.png",
    challenges:
      "High acquisition costs, product-page friction, and low repeat customer retention.",
    focus: [
      "Storefront CRO & UX",
      "Unit-economics media",
      "Email & WhatsApp retention",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    desc: "Clear digital visibility, patient trust, and faster appointment journeys.",
    iconKey: "heart",
    image: "/images/Focused Work in a Modern Office.png",
    challenges:
      "Local search gaps, unclear treatment info, and slow appointment confirmations.",
    focus: [
      "Google Maps & local search",
      "Treatment clarity UX",
      "Appointment intake flows",
    ],
  },
  {
    id: "hospitality-travel",
    name: "Hospitality & Travel",
    desc: "Stronger direct visibility, guest engagement, and booking enquiries.",
    iconKey: "home",
    image: "/images/Warm Resort Welcome at Reception.png",
    challenges:
      "Heavy OTA reliance, seasonal swings, and scattered booking messages.",
    focus: [
      "Property storytelling UX",
      "Destination & Maps SEO",
      "Direct WhatsApp enquiries",
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    desc: "Higher-intent project enquiries and structured buyer journeys.",
    iconKey: "building",
    image: "/images/Responsive Architecture Website Workspace.png",
    challenges:
      "Low-intent lead volume, inconsistent presentation, and delayed follow-ups.",
    focus: [
      "Project landing pages",
      "Qualified lead routing",
      "Visual trust architecture",
    ],
  },
  {
    id: "education",
    name: "Education",
    desc: "Consistent student acquisition, program clarity, and counselling workflows.",
    iconKey: "cap",
    image: "/images/Business Management Classroom Presentation.png",
    challenges:
      "Seasonal admissions peaks, information gaps, and manual follow-ups.",
    focus: [
      "Program communication",
      "Targeted search funnels",
      "Counselling scheduling",
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    desc: "Clear industrial positioning, digital catalogues, and B2B buyer enquiries.",
    iconKey: "cog",
    image: "/images/Industrial Factory Floor Teamwork.png",
    challenges:
      "Outdated catalogues, offline referral reliance, and invisible production strength.",
    focus: [
      "B2B capability showcases",
      "Commercial search visibility",
      "RFQ & distributor capture",
    ],
  },
  {
    id: "professional-services",
    name: "Professional Services",
    desc: "Credible market authority, buyer trust, and reliable consultation pipelines.",
    iconKey: "brief",
    image: "/images/Friendly Professional at the Office Desk.png",
    challenges:
      "Price-driven competition, prospect qualification, and manual follow-ups.",
    focus: [
      "Authority positioning",
      "Consultation landing UX",
      "Automated intake & calendar",
    ],
  },
];

// Genuine Approved Work & Clearly Labelled Concept Projects (Section 6I)
export const CASE_STUDIES = [
  {
    slug: "apna-loanwala",
    badge: "Client Work",
    isConcept: false,
    category: "Financial Services · Loan Consultancy",
    title: "Making Loan Information Easier to Understand",
    client: "Apna Loanwala",
    location: "Udaipur, Rajasthan",
    image: "/images/Friendly Professional at the Office Desk.png",
    overview:
      "Social content planning and clear digital communication helping borrowers understand eligibility and loan options.",
    context:
      "Apna Loanwala supports individuals and MSMEs with personal, vehicle, business, and project finance enquiries.",
    challenge:
      "Borrowers often struggle with eligibility criteria, documentation rules, and rejection reasons before enquiring.",
    objectives: [
      "Simplify complex loan topics for everyday borrowers",
      "Build consistent educational social communication",
      "Convert passive views into clearer enquiries",
    ],
    strategy:
      "Create approachable, question-led content around loan eligibility and customer concerns.",
    workPerformed: [
      "Social content calendar",
      "Educational loan explainers",
      "Vehicle & business finance creatives",
      "Enquiry-focused CTA templates",
    ],
    deliverables: [
      "Monthly content calendars",
      "Branded explainer carousels",
      "Clear enquiry messaging",
    ],
    results:
      "A clearer digital presence helping prospective borrowers understand options and reach out with confidence.",
    learning:
      "Answering real eligibility questions upfront leads to better-informed customer enquiries.",
    relatedCapabilities: [
      {
        title: "Growth Strategy & Positioning",
        href: "/capabilities/growth-strategy-positioning",
      },
      {
        title: "Marketing & Demand Generation",
        href: "/capabilities/marketing-demand-generation",
      },
    ],
  },
  {
    slug: "tbh-events",
    badge: "Client Work",
    isConcept: false,
    category: "Event Management · Weddings · Corporate Events",
    title: "Presenting Event Experiences Through Premium Visual Storytelling",
    client: "TBH Events — The Black Horse Entertainment",
    location: "Udaipur, Rajasthan",
    image: "/images/Collaborative Startup Team Meeting.png",
    overview:
      "Visual storytelling and content direction showcasing full-scale wedding, destination event, and corporate production.",
    context:
      "TBH Events delivers end-to-end weddings, artist management, hospitality, logistics, and corporate productions.",
    challenge:
      "Clients need to see full production orchestration and hospitality depth—not just surface event decor.",
    objectives: [
      "Elevate visual brand perception",
      "Showcase end-to-end hospitality & production depth",
      "Present multi-vertical capabilities clearly",
    ],
    strategy:
      "Build a cohesive visual storytelling direction highlighting end-to-end orchestration.",
    workPerformed: [
      "Social content direction",
      "Event showcase carousels",
      "Cinematic reel concepts",
      "Destination & corporate storytelling",
    ],
    deliverables: [
      "Visual storytelling direction",
      "Carousel & reel concepts",
      "Multi-vertical service messaging",
    ],
    results:
      "A sharper visual presentation designed to engage destination wedding and corporate event buyers.",
    learning:
      "Experiential brands earn trust by showing full orchestration behind the scenes.",
    relatedCapabilities: [
      {
        title: "Marketing & Demand Generation",
        href: "/capabilities/marketing-demand-generation",
      },
      {
        title: "Conversion & Digital Experience",
        href: "/capabilities/conversion-digital-experience",
      },
    ],
  },
  {
    slug: "ck-homestay",
    badge: "Concept Case Study",
    isConcept: true,
    category: "Hospitality · Homestay · Tourism",
    title: "Turning a Homestay’s Online Presence into a Booking Journey",
    client: "CK Homestay, Udaipur (Concept)",
    location: "Udaipur, Rajasthan",
    image: "/images/Warm Resort Welcome at Reception.png",
    overview:
      "Concept architecture showing how boutique stays can reduce OTA reliance with local search and direct WhatsApp enquiries.",
    context:
      "Illustrative hospitality concept demonstrating SM NextGen’s connected web, local SEO, and enquiry workflow.",
    challenge:
      "Boutique stays often lose direct margin to OTAs due to weak local search visibility and scattered enquiry channels.",
    objectives: [
      "Showcase guest experience cleanly online",
      "Improve Udaipur local search discovery",
      "Streamline direct WhatsApp & web enquiries",
    ],
    strategy:
      "Connect local search discovery directly to a clean room showcase and WhatsApp enquiry path.",
    workPerformed: [
      "Hospitality web architecture",
      "Room & experience gallery UX",
      "Udaipur local SEO checklist",
      "Google Business Profile optimization",
      "WhatsApp direct enquiry flow",
    ],
    deliverables: [
      "Direct booking UX concept",
      "Local SEO & GBP checklist",
      "WhatsApp routing flow",
    ],
    results:
      "A clearer direct booking path reducing unnecessary aggregator friction. (Concept illustration — not live client metrics.)",
    learning:
      "Pairing local search visibility with fast WhatsApp enquiry flows strengthens direct hospitality bookings.",
    relatedCapabilities: [
      {
        title: "Conversion & Digital Experience",
        href: "/capabilities/conversion-digital-experience",
      },
      {
        title: "AI & Business Automation",
        href: "/capabilities/ai-business-automation",
      },
    ],
  },
];

// Growth Challenges (Section 6B.2)
export const GROWTH_CHALLENGES = [
  {
    title: "Disconnected Marketing",
    desc: "Your marketing channels generate activity, but they aren’t working towards one clear business objective.",
    iconKey: "layers",
  },
  {
    title: "Leads Without Follow-ups",
    desc: "Potential customers show interest, but slow responses and disconnected processes create missed opportunities.",
    iconKey: "chat",
  },
  {
    title: "Websites That Don’t Convert",
    desc: "Visitors arrive, but confusing experiences and weak conversion journeys prevent them from taking action.",
    iconKey: "browser",
  },
  {
    title: "Unclear Performance",
    desc: "You invest in marketing but lack a clear understanding of which activities contribute to genuine business results.",
    iconKey: "pulse",
  },
  {
    title: "Manual Operations",
    desc: "Repetitive tasks consume time that could be spent on customers, strategy and business development.",
    iconKey: "cog",
  },
];

// Who We Work With (Section 6B.7)
export const WHO_WE_WORK_WITH = [
  {
    title: "Growing SMEs",
    desc: "Owner-led and scaling businesses ready to replace fragmented vendors with one cohesive growth system.",
    iconKey: "building",
  },
  {
    title: "Established Businesses",
    desc: "Organizations modernizing digital experience, automating lead workflows, and unifying attribution.",
    iconKey: "brief",
  },
  {
    title: "Suitable Ambitious Startups",
    desc: "Focused early-stage teams with validated offers building repeatable demand, conversion, and intelligence foundations.",
    iconKey: "rocket",
  },
];

// Five Official Growth Engagements (Section 6B.9 & 6H — No invented prices/SLAs/guarantees)
export const GROWTH_ENGAGEMENTS = [
  {
    num: "01",
    title: "Growth Diagnostic & Audit",
    shortDesc:
      "Deep-dive assessment of positioning, demand channels, conversion funnels, and operational workflows.",
    scope:
      "Comprehensive review across marketing, website experience, CRM follow-up, and analytics gaps.",
    suitability:
      "Businesses needing clarity on what is holding growth back before committing to major implementation.",
    responsibilities:
      "Stakeholder discovery interviews, read-only analytics/channel access, and collaborative priority review.",
    outcome:
      "Prioritized Growth Diagnostic Report and actionable 90-day sequence of next steps.",
    iconKey: "search",
    href: "/how-we-grow/growth-diagnostic",
  },
  {
    num: "02",
    title: "Growth Project Sprint",
    shortDesc:
      "Focused execution sprint for high-impact upgrades like websites, funnels, or AI/CRM automation.",
    scope:
      "Defined deliverables around a specific bottleneck, such as website conversion, landing funnels, or WhatsApp CRM workflows.",
    suitability:
      "Teams with a clear problem to solve who want disciplined execution around agreed milestones.",
    responsibilities:
      "Defined project inputs, timely content/brand approvals, and milestone check-ins.",
    outcome:
      "Production-ready digital asset, campaign foundation, or automation workflow deployed and documented.",
    iconKey: "bolt",
    href: "/how-we-grow/engagements",
  },
  {
    num: "03",
    title: "Comprehensive Growth Partnership",
    shortDesc:
      "Ongoing connected execution across strategy, demand, web experience, automation, and analytics.",
    scope:
      "Continuous cross-disciplinary execution integrating multiple SM NextGen capability pillars.",
    suitability:
      "Growing SMEs seeking one accountable growth partner instead of managing multiple disconnected agencies.",
    responsibilities:
      "Regular strategy reviews, shared KPI visibility, and coordinated internal sales alignment.",
    outcome:
      "Sustained momentum across brand demand, conversion systems, and measurable reporting.",
    iconKey: "layers",
    href: "/how-we-grow/engagements",
  },
  {
    num: "04",
    title: "Enterprise Growth Systems",
    shortDesc:
      "Custom multi-channel technology, AI workflow orchestration, and business intelligence architecture.",
    scope:
      "Tailored technical builds, custom web platforms, multi-location visibility systems, and integrated telemetry.",
    suitability:
      "Established multi-team organizations standardizing acquisition, CRM, and reporting infrastructure.",
    responsibilities:
      "Technical architecture alignment, security/compliance sign-offs, and cross-team enablement.",
    outcome:
      "Scalable, documented growth infrastructure owned cleanly by your organization.",
    iconKey: "building",
    href: "/how-we-grow/engagements",
  },
  {
    num: "05",
    title: "Executive Advisory",
    shortDesc:
      "Senior strategic counsel connecting business economics, marketing priorities, and technology decisions.",
    scope:
      "Structured leadership reviews, vendor evaluation, roadmap governance, and quarterly planning.",
    suitability:
      "Founders and executives with internal execution teams seeking experienced strategic perspective.",
    responsibilities:
      "Scheduled executive sessions, internal performance visibility, and leadership decision ownership.",
    outcome:
      "Sharper capital allocation, strategic focus, and aligned internal execution.",
    iconKey: "compass",
    href: "/how-we-grow/engagements",
  },
];

// Company Philosophy — Exact 9 Principles (Section 6J)
export const PHILOSOPHY_PRINCIPLES = [
  {
    num: "01",
    title: "Strategy before tactics",
    desc: "We establish business clarity, audience fit, and positioning before launching campaigns or tools.",
    iconKey: "compass",
  },
  {
    num: "02",
    title: "Integration over isolation",
    desc: "Marketing, websites, sales follow-up, and technology only compound when they work as one connected system.",
    iconKey: "layers",
  },
  {
    num: "03",
    title: "Outcomes over activity",
    desc: "Busy deliverables mean little without measurable progress in qualified enquiries, conversions, and operational clarity.",
    iconKey: "target",
  },
  {
    num: "04",
    title: "Systems over short-term fixes",
    desc: "One-off hacks fade quickly; documented, repeatable systems continue supporting growth month after month.",
    iconKey: "cog",
  },
  {
    num: "05",
    title: "Evidence over assumptions",
    desc: "Decisions are grounded in actual funnel telemetry, customer behaviour, and honest diagnostics rather than guesswork.",
    iconKey: "chart",
  },
  {
    num: "06",
    title: "Responsible technology adoption",
    desc: "AI and automation are applied where they genuinely save time and improve customer responsiveness, never as empty buzzwords.",
    iconKey: "bolt",
  },
  {
    num: "07",
    title: "Continuous improvement",
    desc: "Growth systems evolve through disciplined testing, measurement, and refinement across every stage.",
    iconKey: "trend",
  },
  {
    num: "08",
    title: "Privacy and customer data ownership",
    desc: "Clients own their domains, accounts, analytics, and customer data, handled with strict confidentiality.",
    iconKey: "shield",
  },
  {
    num: "09",
    title: "Validate before scaling",
    desc: "We verify messaging, conversion paths, and acquisition economics before expanding spend or complexity.",
    iconKey: "check",
  },
];

// Growth OS Proprietary SaaS Features (Section 6K — Available / In Development / Planned)
export const GROWTH_OS_WORKFLOW = [
  "Connect",
  "Audit",
  "Score",
  "Prioritize",
  "Act",
  "Measure",
];

export const GROWTH_OS_FEATURES = [
  {
    title: "Google Business Profile Audits",
    desc: "Understand the strengths and gaps across your Google Business Profile with a structured 24-point diagnostic.",
    status: "Available",
    iconKey: "search",
  },
  {
    title: "Business Profile Insights",
    desc: "Monitor profile completeness, search visibility signals, and customer action patterns from one view.",
    status: "Available",
    iconKey: "chart",
  },
  {
    title: "Growth Score & Recommendations",
    desc: "Receive a prioritized Growth Score alongside clear, high-impact recommendations ordered by effort and relevance.",
    status: "Available",
    iconKey: "target",
  },
  {
    title: "Review Management",
    desc: "Monitor customer feedback, star ratings, and unanswered reviews across your connected location.",
    status: "Available",
    iconKey: "chat",
  },
  {
    title: "AI-Assisted Review Replies",
    desc: "Draft context-aware, respectful responses to customer reviews quickly while retaining full approval control.",
    status: "Available",
    iconKey: "bolt",
  },
  {
    title: "Growth Action Tracking",
    desc: "Organize local visibility tasks, completion progress, and profile action checklists inside your workspace.",
    status: "In Development",
    iconKey: "pulse",
  },
  {
    title: "Multi-Location Rollups & Scheduling",
    desc: "Compare scores across multiple storefronts and schedule local profile updates from a central calendar.",
    status: "Planned",
    iconKey: "layers",
  },
];
