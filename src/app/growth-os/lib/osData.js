// Complete Growth OS Navigation, Multi-Tenant Demo Store & Formatters

export const NAV_GROUPS = [
  {
    group: "OVERVIEW",
    items: [
      { id: "dashboard", label: "Dashboard", icon: "layout-dashboard" },
      { id: "my-business", label: "My Business", icon: "building-2" },
      { id: "growth-score", label: "Growth Score", icon: "gauge" },
      { id: "ai-advisor", label: "AI Growth Advisor", icon: "sparkles" },
    ],
  },
  {
    group: "AI WORKFORCE™",
    items: [
      { id: "ai-workforce", label: "AI Workforce Hub", icon: "cpu" },
      { id: "ai-employees", label: "AI Employees (14+)", icon: "users-round" },
      { id: "ai-tasks", label: "AI Task Board", icon: "list-checks" },
      { id: "ai-approvals", label: "Human Approvals", icon: "shield-alert" },
      { id: "ai-memory", label: "Business Memory", icon: "database" },
      { id: "ai-providers", label: "AI Providers & Router", icon: "sliders-horizontal" },
    ],
  },
  {
    group: "GROWTH TOOLS",
    items: [
      { id: "ai-marketing", label: "AI Marketing Studio", icon: "wand-2" },
      { id: "social-media", label: "Social Media Manager", icon: "calendar-clock" },
      { id: "seo-local", label: "SEO & Local SEO", icon: "search" },
      { id: "gbp", label: "Google Business Profile", icon: "map-pin" },
      { id: "competitors", label: "Competitor Intelligence", icon: "radar" },
      { id: "advertising", label: "Advertising Manager", icon: "megaphone" },
      { id: "website-analyzer", label: "Website Analyzer", icon: "globe" },
    ],
  },
  {
    group: "SALES & CUSTOMERS",
    items: [
      { id: "leads", label: "Lead Management", icon: "users" },
      { id: "crm-pipeline", label: "CRM Pipeline", icon: "kanban" },
      { id: "contacts", label: "Contacts", icon: "contact-2" },
      { id: "whatsapp", label: "WhatsApp Automation", icon: "message-circle" },
      { id: "campaigns", label: "Campaigns", icon: "send" },
      { id: "feedback", label: "Customer Feedback", icon: "heart-handshake" },
      { id: "reputation", label: "Reputation Management", icon: "star" },
    ],
  },
  {
    group: "AUTOMATION",
    items: [
      { id: "automation-center", label: "Automation Center", icon: "zap" },
      { id: "ai-agents", label: "AI Agents", icon: "bot" },
      { id: "workflow-builder", label: "Workflow Builder", icon: "git-branch" },
      { id: "notifications", label: "Notifications", icon: "bell" },
    ],
  },
  {
    group: "INTELLIGENCE",
    items: [
      { id: "growth-analytics", label: "Growth Analytics", icon: "trending-up" },
      { id: "marketing-analytics", label: "Marketing Analytics", icon: "bar-chart-3" },
      { id: "sales-analytics", label: "Sales Analytics", icon: "pie-chart" },
      { id: "reports", label: "Reports", icon: "file-text" },
    ],
  },
  {
    group: "MANAGEMENT",
    items: [
      { id: "team", label: "Team & Permissions", icon: "shield-check" },
      { id: "integrations", label: "Integrations", icon: "plug" },
      { id: "billing", label: "Subscription & Billing", icon: "credit-card" },
      { id: "settings", label: "Settings", icon: "settings" },
      { id: "help", label: "Help & Support", icon: "help-circle" },
    ],
  },
];

export const ALL_NAV_ITEMS = NAV_GROUPS.flatMap((g) =>
  g.items.map((item) => ({ ...item, group: g.group }))
);

export const KPI_DEFINITIONS = [
  { key: "revenue", title: "Monthly Revenue", icon: "indian-rupee", format: "inr" },
  { key: "totalLeads", title: "Total Leads", icon: "users", format: "num" },
  { key: "convRate", title: "Conversion Rate", icon: "percent", format: "pct" },
  { key: "adSpend", title: "Ad Spend", icon: "wallet", format: "inr" },
  { key: "roas", title: "ROAS", icon: "trending-up", format: "x" },
  { key: "webTraffic", title: "Website Traffic", icon: "globe", format: "num" },
  { key: "gbpViews", title: "GBP Profile Views", icon: "map-pin", format: "num" },
  { key: "rating", title: "Avg Customer Rating", icon: "star", format: "star" },
];

export function createDemoWorkspaceExtras(bizId = "biz-1", name = "SM NextGen", location = "Udaipur, Rajasthan") {
  const presets = {
    "ws-saffron": {
      id: "ws-saffron",
      name: "Saffron Cloud Kitchen",
      industry: "Food & Hospitality",
      location: "Udaipur, Rajasthan",
      website: "https://saffronkitchen.in",
      goal: "Increase direct dinner bookings & repeat WhatsApp orders",
      dataMode: "demo",
      score: 74,
      kpis: {
        revenue: { val: 485000, delta: "+18.4%", up: true, spark: [320, 345, 360, 390, 415, 448, 485] },
        totalLeads: { val: 312, delta: "+22.1%", up: true, spark: [210, 230, 245, 260, 280, 296, 312] },
        convRate: { val: 4.8, delta: "+0.7%", up: true, spark: [3.8, 3.9, 4.1, 4.2, 4.4, 4.6, 4.8] },
        adSpend: { val: 42000, delta: "-4.2%", up: true, spark: [48, 46, 45, 44, 43, 42, 42] },
        roas: { val: 5.4, delta: "+0.9x", up: true, spark: [4.1, 4.3, 4.5, 4.8, 5.0, 5.2, 5.4] },
        webTraffic: { val: 8420, delta: "+14.5%", up: true, spark: [6100, 6500, 6800, 7200, 7600, 8100, 8420] },
        gbpViews: { val: 14850, delta: "+28.0%", up: true, spark: [9800, 10500, 11400, 12100, 13200, 14100, 14850] },
        rating: { val: 4.7, delta: "+0.2", up: true, spark: [4.4, 4.4, 4.5, 4.5, 4.6, 4.6, 4.7] },
      },
      monthlySeries: {
        labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
        revenue: [315000, 342000, 368000, 412000, 446000, 485000],
        leads: [195, 218, 236, 264, 289, 312],
        channels: [
          { name: "Google Maps", spend: 8000, revenue: 185000 },
          { name: "Meta Ads", spend: 21000, revenue: 162000 },
          { name: "Organic SEO", spend: 7000, revenue: 88000 },
          { name: "WhatsApp Direct", spend: 6000, revenue: 50000 },
        ],
      },
      funnel: [
        { stage: "Ad & Search Impressions", count: 48200, pct: 100 },
        { stage: "Website & GBP Visits", count: 8420, pct: 17.5 },
        { stage: "Enquiries & WhatsApp Leads", count: 312, pct: 3.7 },
        { stage: "Qualified Bookings", count: 142, pct: 45.5 },
        { stage: "Confirmed Orders", count: 89, pct: 62.7 },
      ],
      leads: [
        { id: "L-101", name: "Raghavendra Singh", phone: "+91 98290 11234", email: "raghav.s@example.in", source: "WhatsApp AI", stage: "Qualified", value: 18500, note: "Family catering enquiry for 40 pax", followUp: "Today, 4:00 PM" },
        { id: "L-102", name: "Meenakshi Joshi", phone: "+91 94141 66789", email: "meenakshi.j@example.in", source: "Google Maps", stage: "New Lead", value: 6400, note: "Weekend dinner table & tasting platter", followUp: "In 2 hours" },
        { id: "L-103", name: "Arjun Rathore", phone: "+91 99280 55412", email: "arjun.r@example.in", source: "Meta Ads", stage: "Proposal Sent", value: 34000, note: "Corporate lunch subscription quote sent", followUp: "Tomorrow, 11:00 AM" },
        { id: "L-104", name: "Priya Kumawat", phone: "+91 98281 90344", email: "priya.k@example.in", source: "Website Form", stage: "Contacted", value: 12000, note: "Birthday dinner package query", followUp: "Today, 6:30 PM" },
        { id: "L-105", name: "Vikramaditya Mehta", phone: "+91 94133 88210", email: "vikram.m@example.in", source: "WhatsApp AI", stage: "Won", value: 46000, note: "Confirmed event banquet booking", followUp: "Closed Won" },
      ],
      keywords: [
        { term: "best cloud kitchen udaipur", rank: 2, change: +3, volume: 2400, difficulty: "Medium" },
        { term: "rajasthani thali delivery udaipur", rank: 1, change: +2, volume: 1900, difficulty: "Low" },
        { term: "corporate lunch catering udaipur", rank: 4, change: +1, volume: 880, difficulty: "Medium" },
        { term: "authentic dal baati near me", rank: 3, change: -1, volume: 3200, difficulty: "High" },
      ],
      adCampaigns: [
        { id: "AD-01", name: "Udaipur Dinner Combo – Meta Lead Gen", channel: "Meta Ads", status: "Active", spend: 18500, leads: 124, cpl: 149, roas: "6.2x" },
        { id: "AD-02", name: "Corporate Tiffin & Catering Search", channel: "Google Ads", status: "Active", spend: 14200, leads: 68, cpl: 209, roas: "4.9x" },
        { id: "AD-03", name: "Weekend Thali Retargeting Reel", channel: "Instagram Ads", status: "Paused", spend: 9300, leads: 39, cpl: 238, roas: "3.8x" },
      ],
      competitors: [
        { name: "Saffron Cloud Kitchen (You)", rating: 4.7, reviews: 218, postsPerMo: 12, speed: "84/100", share: "34%" },
        { name: "Mewar Spice Box", rating: 4.4, reviews: 164, postsPerMo: 4, speed: "61/100", share: "26%" },
        { name: "Royal Kitchen Udaipur", rating: 4.2, reviews: 129, postsPerMo: 2, speed: "58/100", share: "21%" },
        { name: "Heritage Tiffin Co.", rating: 4.5, reviews: 95, postsPerMo: 6, speed: "72/100", share: "19%" },
      ],
      socialPosts: [
        { id: "SP-1", platform: "Instagram Reel", title: "Behind the Scenes: Royal Rajasthani Dal Baati Prep", date: "Today, 6:30 PM", status: "Scheduled" },
        { id: "SP-2", platform: "Google Business Post", title: "Weekend Family Feast — 15% Off Direct WhatsApp Orders", date: "Tomorrow, 11:00 AM", status: "Ready" },
        { id: "SP-3", platform: "WhatsApp Broadcast", title: "Friday Special Menu + Instant Booking Link", date: "Fri, 12:30 PM", status: "Published" },
      ],
      insights: [
        { id: "INS-1", title: "14% Conversion Opportunity on Mobile Checkout", detail: "Your Google Business Profile drives high weekend views, but customers waiting >3 minutes on menu replies drop off. Enable automated WhatsApp menu trigger.", impact: "High Impact", badge: "WhatsApp AI", targetNav: "whatsapp" },
        { id: "INS-2", title: "Publish 4 High-Intent Geo Photos on GBP", detail: "Competitors in Udaipur average 24 dish photos vs your 14. Uploading verified high-res photos lifts map pack clicks.", impact: "+6 Score Pts", badge: "Growth Score", targetNav: "growth-score" },
        { id: "INS-3", title: "3 Leads Awaiting Follow-Up Today", detail: "Raghavendra Singh (₹18,500) and Arjun Rathore (₹34,000) have open proposals. Send automated WhatsApp nudge.", impact: "₹52.5k Pipeline", badge: "CRM Pipeline", targetNav: "crm-pipeline" },
      ],
    },
    "ws-homestay": {
      id: "ws-homestay",
      name: "Udaipur Heritage Homestay",
      industry: "Boutique Hospitality",
      location: "Pichola Lake, Udaipur",
      website: "https://udaipurheritage.com",
      goal: "Boost direct room bookings & reduce OTA commission dependency",
      dataMode: "demo",
      score: 82,
      kpis: {
        revenue: { val: 720000, delta: "+24.2%", up: true, spark: [490, 520, 560, 610, 650, 685, 720] },
        totalLeads: { val: 194, delta: "+16.8%", up: true, spark: [130, 142, 155, 168, 176, 185, 194] },
        convRate: { val: 6.2, delta: "+1.1%", up: true, spark: [4.6, 4.9, 5.1, 5.4, 5.7, 6.0, 6.2] },
        adSpend: { val: 58000, delta: "+2.1%", up: false, spark: [52, 54, 55, 56, 57, 58, 58] },
        roas: { val: 6.8, delta: "+1.2x", up: true, spark: [5.1, 5.4, 5.7, 6.0, 6.3, 6.5, 6.8] },
        webTraffic: { val: 11200, delta: "+19.3%", up: true, spark: [7900, 8400, 9100, 9600, 10200, 10800, 11200] },
        gbpViews: { val: 22400, delta: "+31.4%", up: true, spark: [14200, 15500, 16800, 18100, 19600, 21100, 22400] },
        rating: { val: 4.9, delta: "+0.1", up: true, spark: [4.7, 4.7, 4.8, 4.8, 4.8, 4.9, 4.9] },
      },
      monthlySeries: {
        labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
        revenue: [510000, 560000, 595000, 635000, 678000, 720000],
        leads: [132, 148, 156, 171, 182, 194],
        channels: [
          { name: "Google Maps", spend: 10000, revenue: 295000 },
          { name: "Meta Ads", spend: 28000, revenue: 235000 },
          { name: "Organic SEO", spend: 12000, revenue: 125000 },
          { name: "WhatsApp Direct", spend: 8000, revenue: 65000 },
        ],
      },
      funnel: [
        { stage: "Ad & Search Impressions", count: 62500, pct: 100 },
        { stage: "Website & GBP Visits", count: 11200, pct: 17.9 },
        { stage: "Direct Room Enquiries", count: 194, pct: 1.7 },
        { stage: "Dates Checked", count: 126, pct: 64.9 },
        { stage: "Direct Bookings Confirmed", count: 68, pct: 54.0 },
      ],
      leads: [
        { id: "L-201", name: "Elena & Marc Laurent", phone: "+33 612 98 44 10", email: "laurent@example.fr", source: "Google Maps", stage: "Proposal Sent", value: 84000, note: "4 nights Lake View Suite in Oct", followUp: "Today, 5:00 PM" },
        { id: "L-202", name: "Nikhil & Ananya Kapoor", phone: "+91 98111 45321", email: "kapoor.n@example.in", source: "Meta Ads", stage: "Qualified", value: 52000, note: "Anniversary weekend getaway", followUp: "In 3 hours" },
        { id: "L-203", name: "Dr. Suresh Bansal", phone: "+91 98292 77812", email: "bansal.s@example.in", source: "WhatsApp AI", stage: "Won", value: 66000, note: "3 rooms booked directly — zero OTA commission", followUp: "Closed Won" },
      ],
      keywords: [
        { term: "boutique heritage homestay udaipur", rank: 1, change: +2, volume: 3600, difficulty: "Medium" },
        { term: "lake view stay near pichola udaipur", rank: 2, change: +1, volume: 2900, difficulty: "High" },
        { term: "direct booking boutique hotel udaipur", rank: 3, change: +4, volume: 1250, difficulty: "Low" },
      ],
      adCampaigns: [
        { id: "AD-201", name: "Luxury Weekend Escape – Delhi/Mumbai Tier-1", channel: "Meta Ads", status: "Active", spend: 28000, leads: 92, cpl: 304, roas: "7.1x" },
        { id: "AD-202", name: "Brand + Lake Pichola Stay Exact Match", channel: "Google Ads", status: "Active", spend: 19000, leads: 64, cpl: 297, roas: "6.9x" },
      ],
      competitors: [
        { name: "Udaipur Heritage Homestay (You)", rating: 4.9, reviews: 342, postsPerMo: 10, speed: "89/100", share: "41%" },
        { name: "Lakeview Haveli", rating: 4.5, reviews: 270, postsPerMo: 5, speed: "66/100", share: "31%" },
        { name: "Old City Courtyard Stay", rating: 4.3, reviews: 185, postsPerMo: 2, speed: "60/100", share: "28%" },
      ],
      socialPosts: [
        { id: "SP-21", platform: "Instagram Carousel", title: "Sunset Rooftop Breakfast Overlooking Lake Pichola", date: "Today, 7:00 PM", status: "Scheduled" },
        { id: "SP-22", platform: "Google Business Post", title: "Book Direct & Save 15% + Complimentary Airport Pickup", date: "Tomorrow, 10:00 AM", status: "Ready" },
      ],
      insights: [
        { id: "INS-21", title: "Direct Booking Flow Saved ₹94,000 in OTA Fees", detail: "WhatsApp instant room-availability replies helped convert 68 direct stays this month.", impact: "Revenue Highlight", badge: "Analytics", targetNav: "sales-analytics" },
        { id: "INS-22", title: "Reply to Pending Guest Reviews", detail: "Prompt hospitality replies boost Google Maps ranking velocity in peak season.", impact: "+4 Score Pts", badge: "Reputation", targetNav: "reputation" },
      ],
    },
    "ws-clinic": {
      id: "ws-clinic",
      name: "Apex Dental & Implant Clinic",
      industry: "Healthcare & Clinics",
      location: "Malviya Nagar, Jaipur",
      website: "https://apexdentaljaipur.in",
      goal: "Grow high-value implant consultations & automate patient reminders",
      dataMode: "demo",
      score: 68,
      kpis: {
        revenue: { val: 615000, delta: "+15.0%", up: true, spark: [440, 470, 505, 535, 560, 590, 615] },
        totalLeads: { val: 248, delta: "+19.5%", up: true, spark: [168, 180, 195, 208, 222, 236, 248] },
        convRate: { val: 5.1, delta: "+0.8%", up: true, spark: [3.9, 4.1, 4.4, 4.6, 4.8, 4.9, 5.1] },
        adSpend: { val: 48000, delta: "-2.5%", up: true, spark: [52, 51, 50, 50, 49, 48, 48] },
        roas: { val: 5.9, delta: "+0.6x", up: true, spark: [4.8, 5.0, 5.2, 5.4, 5.6, 5.8, 5.9] },
        webTraffic: { val: 9640, delta: "+12.8%", up: true, spark: [7100, 7600, 8000, 8500, 8900, 9300, 9640] },
        gbpViews: { val: 18300, delta: "+21.7%", up: true, spark: [12500, 13400, 14600, 15500, 16600, 17400, 18300] },
        rating: { val: 4.8, delta: "+0.1", up: true, spark: [4.6, 4.6, 4.7, 4.7, 4.7, 4.8, 4.8] },
      },
      monthlySeries: {
        labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
        revenue: [420000, 458000, 495000, 535000, 578000, 615000],
        leads: [162, 178, 194, 210, 230, 248],
        channels: [
          { name: "Google Maps", spend: 12000, revenue: 260000 },
          { name: "Meta Ads", spend: 20000, revenue: 185000 },
          { name: "Organic SEO", spend: 9000, revenue: 112000 },
          { name: "WhatsApp Direct", spend: 7000, revenue: 58000 },
        ],
      },
      funnel: [
        { stage: "Ad & Search Impressions", count: 52000, pct: 100 },
        { stage: "Website & GBP Visits", count: 9640, pct: 18.5 },
        { stage: "Consultation Enquiries", count: 248, pct: 2.6 },
        { stage: "Appointments Scheduled", count: 164, pct: 66.1 },
        { stage: "Treatments Started", count: 94, pct: 57.3 },
      ],
      leads: [
        { id: "L-301", name: "Ramesh Agarwal", phone: "+91 98290 44312", email: "ramesh.a@example.in", source: "Google Ads", stage: "Qualified", value: 65000, note: "Full mouth dental implant consultation", followUp: "Today, 3:30 PM" },
        { id: "L-302", name: "Sneha Choudhary", phone: "+91 99291 22450", email: "sneha.c@example.in", source: "Instagram", stage: "New Lead", value: 42000, note: "Invisible aligners enquiry", followUp: "In 1 hour" },
        { id: "L-303", name: "Kavita Sharma", phone: "+91 94140 88911", email: "kavita.s@example.in", source: "Google Maps", stage: "Won", value: 38000, note: "Root canal + crown booked", followUp: "Closed Won" },
      ],
      keywords: [
        { term: "dental implant specialist malviya nagar", rank: 2, change: +3, volume: 1800, difficulty: "Medium" },
        { term: "best dentist in jaipur near me", rank: 4, change: +2, volume: 5400, difficulty: "High" },
        { term: "clear aligners jaipur cost", rank: 3, change: +1, volume: 1400, difficulty: "Medium" },
      ],
      adCampaigns: [
        { id: "AD-301", name: "Implant Consultations – Google Search", channel: "Google Ads", status: "Active", spend: 24000, leads: 98, cpl: 245, roas: "6.4x" },
        { id: "AD-302", name: "Smile Makeover & Aligners Reel", channel: "Meta Ads", status: "Active", spend: 16500, leads: 76, cpl: 217, roas: "5.2x" },
      ],
      competitors: [
        { name: "Apex Dental Clinic (You)", rating: 4.8, reviews: 189, postsPerMo: 8, speed: "76/100", share: "32%" },
        { name: "Jaipur Smile Studio", rating: 4.6, reviews: 230, postsPerMo: 9, speed: "81/100", share: "38%" },
        { name: "Care32 Dental Hub", rating: 4.3, reviews: 112, postsPerMo: 3, speed: "62/100", share: "30%" },
      ],
      socialPosts: [
        { id: "SP-31", platform: "Instagram Reel", title: "3 Myths About Painless Dental Implants Explained", date: "Today, 5:00 PM", status: "Scheduled" },
        { id: "SP-32", platform: "Google Business Post", title: "Complimentary Digital Smile Scan This Week", date: "Thu, 10:30 AM", status: "Ready" },
      ],
      insights: [
        { id: "INS-31", title: "Add Appointment Booking Widget Above Fold", detail: "Website analyzer shows 22% mobile visitors bounce before scrolling to booking form.", impact: "+12% Leads", badge: "Website Fix", targetNav: "website-analyzer" },
        { id: "INS-32", title: "Follow Up With Ramesh Agarwal (₹65k)", detail: "High-value implant lead waiting since this morning.", impact: "Urgent", badge: "CRM Pipeline", targetNav: "crm-pipeline" },
      ],
    },
  };

  if (presets[bizId]) return presets[bizId];

  // Live / Custom workspace default enrichment grounded in SM NextGen or user business
  return {
    id: bizId,
    name,
    industry: "Business Growth & Services",
    location,
    website: "https://www.smnextgen.com",
    goal: "Scale qualified inbound enquiries, local Maps visibility, and conversion ROI",
    dataMode: "live",
    score: 90,
    kpis: {
      revenue: { val: 540000, delta: "+16.2%", up: true, spark: [360, 390, 420, 455, 480, 510, 540] },
      totalLeads: { val: 148, delta: "+18.4%", up: true, spark: [88, 96, 105, 118, 128, 138, 148] },
      convRate: { val: 5.4, delta: "+0.8%", up: true, spark: [4.0, 4.2, 4.5, 4.7, 5.0, 5.2, 5.4] },
      adSpend: { val: 38000, delta: "-3.1%", up: true, spark: [42, 41, 40, 40, 39, 38, 38] },
      roas: { val: 5.8, delta: "+0.7x", up: true, spark: [4.4, 4.6, 4.9, 5.1, 5.4, 5.6, 5.8] },
      webTraffic: { val: 7850, delta: "+21.0%", up: true, spark: [5200, 5600, 6100, 6500, 7000, 7450, 7850] },
      gbpViews: { val: 12400, delta: "+24.5%", up: true, spark: [7900, 8600, 9400, 10200, 11000, 11800, 12400] },
      rating: { val: 5.0, delta: "+0.0", up: true, spark: [5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0] },
    },
    monthlySeries: {
      labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
      revenue: [345000, 380000, 418000, 460000, 498000, 540000],
      leads: [84, 96, 108, 122, 136, 148],
      channels: [
        { name: "Google Maps", spend: 6000, revenue: 195000 },
        { name: "Meta Ads", spend: 16000, revenue: 148000 },
        { name: "Organic SEO", spend: 9000, revenue: 125000 },
        { name: "WhatsApp Direct", spend: 7000, revenue: 72000 },
      ],
    },
    funnel: [
      { stage: "Ad & Search Impressions", count: 42800, pct: 100 },
      { stage: "Website & GBP Visits", count: 7850, pct: 18.3 },
      { stage: "Qualified Enquiries", count: 148, pct: 1.9 },
      { stage: "Growth Consultations", count: 76, pct: 51.4 },
      { stage: "Active Retainers", count: 38, pct: 50.0 },
    ],
    leads: [
      { id: "L-1", name: "Aarav Singhal", phone: "+91 98290 31024", email: "aarav@singhalexports.in", source: "Google Maps", stage: "Qualified", value: 45000, note: "Full digital growth + website conversion overhaul", followUp: "Today, 4:30 PM" },
      { id: "L-2", name: "Dr. Nidhi Sharma", phone: "+91 94141 72011", email: "nidhi@sharmaclinic.in", source: "WhatsApp AI", stage: "New Lead", value: 28000, note: "Local SEO & Google Business Profile optimization", followUp: "In 2 hours" },
      { id: "L-3", name: "Karanveer Mehta", phone: "+91 98280 51900", email: "karan@mehtainteriors.in", source: "Website Form", stage: "Proposal Sent", value: 75000, note: "Lead pipeline + Meta performance system", followUp: "Tomorrow, 11:30 AM" },
      { id: "L-4", name: "Apna Loanwala Desk", phone: "+91 99282 18400", email: "ops@apnaloanwala.in", source: "Referral", stage: "Won", value: 62000, note: "Brand identity & conversion funnel deployed", followUp: "Closed Won" },
    ],
    keywords: [
      { term: "digital marketing agency udaipur", rank: 1, change: +2, volume: 1900, difficulty: "Medium" },
      { term: "business growth consultant rajasthan", rank: 2, change: +3, volume: 1100, difficulty: "Medium" },
      { term: "website development company udaipur", rank: 3, change: +1, volume: 2400, difficulty: "High" },
      { term: "whatsapp automation agency india", rank: 4, change: +2, volume: 1650, difficulty: "Medium" },
    ],
    adCampaigns: [
      { id: "AD-1", name: "Udaipur High-Intent Growth Consultation", channel: "Google Ads", status: "Active", spend: 18000, leads: 64, cpl: 281, roas: "6.4x" },
      { id: "AD-2", name: "Founders Growth Audit Lead Gen", channel: "Meta Ads", status: "Active", spend: 14000, leads: 52, cpl: 269, roas: "5.2x" },
    ],
    competitors: [
      { name: `${name} (You)`, rating: 5.0, reviews: 9, postsPerMo: 8, speed: "92/100", share: "38%" },
      { name: "Regional Digital Studio", rating: 4.5, reviews: 24, postsPerMo: 3, speed: "68/100", share: "32%" },
      { name: "Apex Web Solutions", rating: 4.2, reviews: 18, postsPerMo: 2, speed: "61/100", share: "30%" },
    ],
    socialPosts: [
      { id: "SP-1", platform: "Instagram Reel", title: "Why More Traffic Fails Without a Connected Conversion Funnel", date: "Today, 6:00 PM", status: "Scheduled" },
      { id: "SP-2", platform: "Google Business Post", title: "Claim Your 24-Point Business Growth & GBP Diagnostic", date: "Tomorrow, 11:00 AM", status: "Ready" },
    ],
    insights: [
      { id: "INS-1", title: "Strengthen Lead Follow-Up Speed on WhatsApp", detail: "Connecting instant WhatsApp qualification prevents enquiry drop-off between form submit and call back.", impact: "High Impact", badge: "WhatsApp AI", targetNav: "whatsapp" },
      { id: "INS-2", title: "Review Pending 24-Point Growth Audit Signals", detail: "Run or inspect your latest Google Business Profile audit items to unlock additional visibility points.", impact: "+5 Score Pts", badge: "Growth Score", targetNav: "growth-score" },
      { id: "INS-3", title: "Follow Up Active Proposal Leads", detail: "Review high-intent leads currently in Qualified / Proposal Sent stages.", impact: "Pipeline Priority", badge: "CRM Pipeline", targetNav: "crm-pipeline" },
    ],
  };
}

export const INITIAL_WHATSAPP_FLOWS = [
  { id: "WA-1", name: "Instant Enquiry Auto-Reply", desc: "Greets new website & ad leads within 15 seconds with business info and offer link.", active: true, triggerCount: 184, avgTime: "12s" },
  { id: "WA-2", name: "AI Lead Qualification Flow", desc: "Asks 3 quick questions (requirement, timeline, budget) and pushes qualified leads into CRM.", active: true, triggerCount: 96, avgTime: "45s" },
  { id: "WA-3", name: "Appointment & Consultation Reminder", desc: "Sends automatic confirmation + 2-hour reminder before scheduled calls or visits.", active: true, triggerCount: 64, avgTime: "Auto" },
  { id: "WA-4", name: "Post-Visit Google Review Request", desc: "Sends verified Google Maps review link 24 hours after customer purchase or checkout.", active: false, triggerCount: 41, avgTime: "24h" },
];

export const INITIAL_AUTOMATION_RULES = [
  { id: "AR-1", name: "Instant WhatsApp Greeting on New Lead", trigger: "Form / Ad Lead Created", action: "Send WhatsApp Template + Assign Owner", active: true, runs: 312 },
  { id: "AR-2", name: "48-Hour Stale Lead Follow-Up Alert", trigger: "Lead Stage Unchanged > 48h", action: "Notify Sales Rep + Draft AI Follow-Up", active: true, runs: 48 },
  { id: "AR-3", name: "5-Star Review AI Reply Draft", trigger: "New Google Review Posted", action: "Generate AI Draft & Queue Approval", active: true, runs: 76 },
  { id: "AR-4", name: "Weekly Executive Growth Report", trigger: "Every Monday 9:00 AM IST", action: "Compile Revenue, Leads & ROAS Brief", active: false, runs: 14 },
];

export const INITIAL_WORKFLOW_STEPS = [
  { id: "st-1", type: "Trigger", label: "New Lead from Meta Ads / Google Maps", detail: "Instant Webhook Capture" },
  { id: "st-2", type: "Action", label: "Wait 10s → Send WhatsApp Greeting", detail: "Personalized with Lead Name" },
  { id: "st-3", type: "AI Step", label: "AI Qualification & Intent Scoring", detail: "Tags Hot / Warm / Nurture" },
  { id: "st-4", type: "CRM Sync", label: "Create Deal in CRM Pipeline + Notify Team", detail: "Stage: New Lead" },
];

export const INITIAL_AI_AGENTS = [
  { id: "AG-1", name: "Growth Strategy Advisor", role: "Executive Revenue & KPI Strategist", status: "Active", tasksDone: 142, desc: "Monitors conversion rate, CAC, ROAS, and flags highest-ROI weekly actions." },
  { id: "AG-2", name: "WhatsApp Lead Qualifier", role: "24/7 Conversational Receptionist", status: "Active", tasksDone: 418, desc: "Greets enquiries in seconds, qualifies buyer intent, and logs deals in CRM." },
  { id: "AG-3", name: "Reputation & GBP Specialist", role: "Local Search & Review Copilot", status: "Active", tasksDone: 89, desc: "Crafts personalized review replies and flags local 3-Pack keyword opportunities." },
  { id: "AG-4", name: "Creative Marketing Studio", role: "Reels, Ads & Copy Generator", status: "Standby", tasksDone: 64, desc: "Produces brand-aligned ad scripts, Google posts, and campaign calendars." },
];

export const INITIAL_TEAM = [
  { id: "TM-1", name: "Founder / Principal", email: "info@smnextgen.com", role: "Owner", status: "Active" },
  { id: "TM-2", name: "Growth Strategist", email: "strategy@smnextgen.com", role: "Admin", status: "Active" },
  { id: "TM-3", name: "Performance Lead", email: "ads@smnextgen.com", role: "Manager", status: "Active" },
];

export const INITIAL_INTEGRATIONS = [
  { id: "INT-1", name: "Google Business Profile", category: "Local Search & Maps", connected: true, desc: "Sync customer reviews, local search impressions, calls, and 24-point audits." },
  { id: "INT-2", name: "WhatsApp Business Cloud API", category: "Messaging & AI", connected: true, desc: "Power instant enquiry replies, automated follow-ups, and CRM sync." },
  { id: "INT-3", name: "Meta Ads Manager", category: "Paid Acquisition", connected: true, desc: "Pull Facebook & Instagram campaign spend, CPL, and lead forms." },
  { id: "INT-4", name: "Google Analytics 4", category: "Web Intelligence", connected: false, desc: "Track website traffic sessions, funnel drop-offs, and goal conversions." },
  { id: "INT-5", name: "Razorpay / Payment Webhooks", category: "Revenue Attribution", connected: false, desc: "Attribute closed deal payments directly back to campaigns and leads." },
  { id: "INT-6", name: "Custom Website Webhook", category: "Lead Capture", connected: true, desc: "Stream website contact & booking enquiries straight into Growth OS CRM." },
];

export const INITIAL_NOTIFICATIONS = [
  { id: "N-1", title: "New High-Value Lead Captured", body: "Qualification details logged inside CRM Pipeline for immediate follow-up.", time: "14 mins ago", unread: true, targetNav: "crm-pipeline" },
  { id: "N-2", title: "Google Business Profile Audit Ready", body: "24-Point diagnostic breakdown updated with prioritized local visibility recommendations.", time: "2 hours ago", unread: true, targetNav: "growth-score" },
  { id: "N-3", title: "Review Reply Copilot Available", body: "Draft personalized responses for pending customer feedback with 1 click.", time: "Yesterday", unread: false, targetNav: "reputation" },
];

export const BILLING_PLANS = [
  { name: "Free Audit", monthly: 0, tagline: "Explore Growth Score & 1 workspace", features: ["Basic AI Business Growth Audit", "1 Business Workspace", "KPI Preview Command Center"] },
  { name: "Starter Growth", monthly: 2999, tagline: "Essential tools for solo founders", features: ["AI Marketing Studio (50 runs/mo)", "Lead Management CRM (Up to 250 leads)", "Google Business Profile Monitor", "Email Support"] },
  { name: "Growth Pro", monthly: 7999, popular: true, tagline: "Complete AI Growth OS for SMEs", features: ["Unlimited AI Growth Advisor & Studio", "WhatsApp AI Automation Flows", "Full SEO & Competitor Intelligence", "CRM Pipeline + Custom Reports"] },
  { name: "Business Scale", monthly: 18999, tagline: "Multi-channel automation & intelligence", features: ["Up to 5 Business Workspaces", "Visual Workflow Builder & AI Agents", "Ad Attribution (Meta + Google)", "Dedicated Growth Strategist Check-In"] },
  { name: "Agency / White Label", monthly: 39999, tagline: "Built for agencies & multi-brand groups", features: ["Unlimited Client Workspaces", "Client Team Permissions", "GST-Ready Exportable Reporting", "Priority API & Webhook Support"] },
];

export const SAMPLE_INVOICES = [
  { id: "INV-2026-0412", date: "01 Apr 2026", plan: "Growth Pro (Monthly)", base: 7999, gst: 1440, total: 9439, status: "Paid" },
  { id: "INV-2026-0312", date: "01 Mar 2026", plan: "Growth Pro (Monthly)", base: 7999, gst: 1440, total: 9439, status: "Paid" },
  { id: "INV-2026-0212", date: "01 Feb 2026", plan: "Starter Growth (Monthly)", base: 2999, gst: 540, total: 3539, status: "Paid" },
];

export function formatINR(val, currency = "INR") {
  const num = Number(val) || 0;
  if (currency === "USD") {
    return "$" + Math.round(num / 83).toLocaleString("en-US");
  }
  return "₹" + num.toLocaleString("en-IN");
}

export function formatKpiVal(def, val, currency = "INR") {
  if (def.format === "inr") return formatINR(val, currency);
  if (def.format === "pct") return `${val}%`;
  if (def.format === "x") return `${val}x`;
  if (def.format === "star") return `${val} ★`;
  return Number(val || 0).toLocaleString("en-IN");
}

export function generateAiReviewReply(review, tone = "professional", bizName = "SM NextGen") {
  const first = (review?.author || "Valued Customer").split(" ")[0];
  const rating = review?.rating || 5;
  if (rating >= 4) {
    if (tone === "friendly") {
      return `Hi ${first}! 😊 Huge thanks for the awesome ${rating}-star review! We loved helping you at ${bizName} and look forward to welcoming you again soon!`;
    }
    if (tone === "premium") {
      return `Dear ${first}, we sincerely appreciate your ${rating}-star rating and trust in ${bizName}. Delivering remarkable quality and care remains our highest standard.`;
    }
    return `Thank you so much, ${first}, for taking a moment to share a ${rating}-star review! Our entire team at ${bizName} truly appreciates your support and looks forward to serving you again.`;
  }
  if (rating === 3) {
    return `Thank you for your honest feedback, ${first}. At ${bizName}, we strive for 5-star experiences every time and would value a chance to make your next visit even better.`;
  }
  return `Dear ${first}, we sincerely apologize that your recent experience fell short of expectations at ${bizName}. Please reach out to our team directly at info@smnextgen.com so we can make this right promptly.`;
}
