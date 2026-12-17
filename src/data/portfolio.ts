export type FilterGroup = "mobile" | "web" | "live";

export interface ProcessStep {
  step: string;
  name: string;
  activities: string[];
}

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface MedTrackData {
  problemStatement: string;
  possibleSolution: string;
  approach: string;
  designProcess: ProcessStep[];
  surveyQuestions: string[];
  surveyStats: { yes: number; no: number; label: string; question: string; insight: string }[];
  counterInsight: { title: string; body: string };
  keyFeaturesDerived: string[];
  personas: {
    name: string;
    archetype: string;
    age: number;
    role: string;
    tone: "lavender" | "teal";
    challenges: string;
    goals: string;
    whyApp: string;
  }[];
  empathyMap: { says: string[]; thinks: string[]; does: string[]; feels: string[] };
  taskFlows: {
    ai: { title: string; subtitle: string; steps: string[] };
    manual: { title: string; subtitle: string; steps: string[] };
  };
  screenWalkthrough: { id: string; label: string; title: string; annotations: string[] }[];
  designSystem: {
    colors: ColorSwatch[];
    grid: { columns: number; type: string; margin: string; gutter: string };
    typography: {
      font: string;
      weights: string[];
      scale: { name: string; size: string; lineHeight: string }[];
    };
  };
  conclusion: string;
}

export interface HarvestlyData {
  problemStatement: string;
  uxObjectives: string[];
  designProcess: ProcessStep[];
  keyOutcomes: { metric: string; title: string; desc: string }[];
  checkoutComparison: { before: string[]; after: string[] };
  uiWalkthrough: { id: string; step: string; label: string; title: string; description: string }[];
  tools: { name: string; role: string }[];
  designSystem: {
    primaryRationale: string;
    colors: ColorSwatch[];
    typography: { font: string; weights: string[]; sizes: string[] };
    wireframeScreens: string[];
  };
}

export interface PawsitivelyData {
  problemStatement: string;
  hypothesis: string;
  hypothesisPoints: string[];
  designProcess: ProcessStep[];
  secondaryResearch: {
    intro: string;
    appsAudited: { name: string; rating: string; issues: string }[];
    insights: string[];
  };
  surveyStats: { ratio: string; pct: number; label: string }[];
  samplingDecisions: string[];
  interviewInsights: string[];
  persona: {
    name: string;
    age: string;
    occupation: string;
    petName: string;
    quote: string;
    bio: string;
    traits: string[];
  };
  affinityMap: Record<string, string[]>;
  competitiveAnalysis: {
    competitors: string[];
    rows: { feature: string; values: boolean[] }[];
  };
  userStories: string[];
  features: { title: string; desc: string }[];
  userFlow: {
    entry: string[];
    branches: { name: string; steps: string[] }[];
  };
  designSystem: {
    primaryRationale: string;
    colors: ColorSwatch[];
    typography: { font: string; weights: string[]; sizes: string[] };
  };
  conclusion: string;
}

export interface SpecscartAudit {
  id: string;
  number: string;
  title: string;
  findings: string[];
  beforeSummary: string;
  afterSummary: string;
  sampleFaqs?: string[];
}

export interface SpecscartData {
  about: string;
  role: string;
  audits: SpecscartAudit[];
  conclusion: string;
}

export interface LiveProjectData {
  productOverview: string;
  myRole: string;
  highlights: { metric: string; title: string; desc: string }[];
  designPillars: { num: string; title: string; body: string }[];
  brandSystem: {
    rationale: string;
    colors: ColorSwatch[];
    headingFont: string;
    bodyFont: string;
    signatureMotifs: string[];
  };
  screens: { id: string; label: string; title: string; caption: string }[];
  conclusion: string;
}

export interface CaseStudy {
  id:
    | "medtrack"
    | "harvestly"
    | "pawsitively-perfect"
    | "specscart"
    | "days-ahead"
    | "skinq";
  slug:
    | "medtrack"
    | "harvestly"
    | "pawsitively-perfect"
    | "specscart"
    | "days-ahead"
    | "skinq";
  order: string;
  title: string;
  fullTitle: string;
  tagline: string;
  category: string;
  filterGroup: FilterGroup;
  status: string;
  accent: string;
  keyMetric: string;
  tags: string[];
  summary: string;
  liveSiteUrl?: string;
  liveSiteLabel?: string;
  roleLabel?: string;
  externalLinks?: { survey: string; interviewGuide: string };
  medtrack?: MedTrackData;
  harvestly?: HarvestlyData;
  pawsitively?: PawsitivelyData;
  specscart?: SpecscartData;
  liveProject?: LiveProjectData;
}

export const PROFILE = {
  name: "Arush Srivastava",
  role: "User Experience Designer",
  location: "Gurugram, Haryana",
  bio: "I am a product designer who understands the power of design in shaping technology. As a business graduate, I also possess the skills to drive business growth. My passion lies in solving user problems and ensuring that they can complete their tasks effectively and efficiently when using digital products and services.",
  resumeUrl:
    "https://docs.google.com/document/d/1PaIpEmZhqIbVg--3todKYuUhLlx31jRx/edit?usp=sharing&ouid=106157513009548306240&rtpof=true&sd=true",
  contact: {
    email: "arushsrivastava14@gmail.com",
    phone: "+91 6386239311",
    phoneHref: "tel:+916386239311",
    linkedin: "https://www.linkedin.com/in/arush99/",
  },
} as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "medtrack",
    slug: "medtrack",
    order: "01",
    title: "MedTrack",
    fullTitle: "MedTrack Case Study",
    tagline:
      "Helping users stay on track with their medications through AI prescription scanning and effortless adherence tracking.",
    category: "Mobile App · AI & Healthcare",
    filterGroup: "mobile",
    status: "Done",
    accent: "#00897B",
    keyMetric: "90% survey validation across 5 core AI & tracking features",
    tags: ["UI/UX", "User Research", "Figma", "Wireframing", "Iteration", "MobileDesign"],
    summary:
      "An AI-assisted medication adherence mobile app that scans doctor prescriptions into editable reminders, tracks dose streaks, and alerts users before inventory runs out.",
    medtrack: {
      problemStatement:
        "Many individuals struggle to manage their medication schedules effectively, leading to missed doses, incorrect usage, and potential health risks. The lack of an easy-to-use system for tracking medications, setting reminders, and ensuring adherence poses significant challenges for patients, especially those with complex prescriptions or chronic conditions. There is a need for a solution that simplifies medication management, reduces errors, and improves adherence, ultimately supporting better health outcomes.",
      possibleSolution:
        "An intelligent medication management feature simplifies tracking with AI-powered prescription scans, reminders, progress tracking, refill alerts, and caregiver support, ensuring effortless management and better health outcomes.",
      approach:
        "The goal is to develop a medication management app that helps users stay consistent with their medications, reducing missed doses and improper usage. The app will feature medication reminders and leverage AI integration to streamline usability. A key focus will be designing a user-centric interface to ensure a seamless and intuitive experience.",
      designProcess: [
        { step: "01", name: "Empathize", activities: ["User Research", "Google Forms Survey"] },
        { step: "02", name: "Define", activities: ["User Persona", "Empathy Map"] },
        { step: "03", name: "Ideate", activities: ["Brainstorming", "Dual Task Flows"] },
        { step: "04", name: "Design", activities: ["Paper Wireframes", "Visual Design", "Prototype"] },
        { step: "05", name: "Iterate", activities: ["Improvements", "Usability Refinement"] },
      ],
      surveyQuestions: [
        "Would you find an app helpful for tracking your medications, doses, and usage?",
        "What are your thoughts on automatic prescription data collection? Would this make medication management easier for you?",
        "How valuable would medication reminders be to you?",
        "Would the ability to review and edit AI-collected prescription data be useful to ensure accuracy?",
        "Would you find medication restock suggestions helpful?",
        "Would detailed medication descriptions help you better understand each medicine's purpose?",
        "Do you currently use any apps to manage your medications and reminders?",
        "What additional features would you like to see in a medication management app?",
      ],
      surveyStats: [
        {
          yes: 90,
          no: 10,
          label: "Medication & Dose Tracking",
          question: "Do you agree that an app can help you keep track of your medicines and its dose and usage?",
          insight: "More than 90% agree an app can help track and remind about medications.",
        },
        {
          yes: 90,
          no: 10,
          label: "AI Prescription Extraction",
          question: "How do you feel about the app automatically collecting data from your prescriptions?",
          insight: "More than 90% agree automatic data collection from prescriptions would be very useful.",
        },
        {
          yes: 90,
          no: 10,
          label: "Timely Dose Reminders",
          question: "Do you find the reminders for taking your medicines on time helpful?",
          insight: "More than 90% agree reminders help them take medicines on time.",
        },
        {
          yes: 90,
          no: 10,
          label: "Review & Edit AI Output",
          question: "Do you think editing the data collected by AI from your prescription would be helpful?",
          insight: "More than 90% agree an editing option is essential to guarantee exact records after AI extraction.",
        },
        {
          yes: 90,
          no: 10,
          label: "Restock Suggestions",
          question: "Do you think getting suggestions to restock medicines would be helpful?",
          insight: "Respondents overwhelmingly validated timely restock suggestions before inventory runs out.",
        },
      ],
      counterInsight: {
        title: "Research-Driven Restraint: No Detailed Medicine Descriptions",
        body: "The majority of survey respondents denied that detailed medicine descriptions make usage easier. Consequently, MedTrack intentionally avoids long clinical explanations so patients consult their doctors directly for diagnosis and dosage requirements.",
      },
      keyFeaturesDerived: [
        "Track and remind for time-to-time medications.",
        "Automatic data collection from doctor's prescriptions.",
        "Reminders to help users take their medicines on time.",
        "Editing option for a better and exact record of data.",
        "Restock suggestions for medicines before running out.",
        "No detailed clinical descriptions so users safely consult doctors for medical requirements.",
      ],
      personas: [
        {
          name: "Simran",
          archetype: "The Busy Professional",
          age: 32,
          role: "Marketing Manager",
          tone: "lavender",
          challenges: "Forgets migraine meds due to a hectic schedule; struggles with refills and appointments.",
          goals: "Stay consistent with meds; simplify health management.",
          whyApp: "Offers reminders and organization during busy days.",
        },
        {
          name: "Gaurav",
          archetype: "The Health-Conscious Millennial",
          age: 29,
          role: "Graphic Designer",
          tone: "teal",
          challenges:
            "Juggling irregular work hours makes it hard to stick to a medication schedule for anxiety and migraines. Often forgets refills.",
          goals: "Manage health effectively while maintaining work-life balance.",
          whyApp: "Automated reminders and refill alerts help Gaurav stay on track without disrupting their workflow.",
        },
      ],
      empathyMap: {
        says: [
          "I often forget to take my medication.",
          "I wish there was an easier way to keep track of my doses.",
          "I'm worried about missing doses and what it might do to my health.",
        ],
        thinks: [
          "I need a reliable way to remind myself when to take my medications.",
          "I don't want to deal with the confusion of multiple medications and schedules.",
          "I hope this app will help me feel more in control of my health.",
        ],
        does: [
          "Checks medication instructions and lists frequently.",
          "Sets alarms manually on the phone but often forgets to reset them.",
          "Looks for solutions online to make medication management easier.",
        ],
        feels: [
          "Anxious about the consequences of missing doses.",
          "Frustrated with the complexity of managing multiple medications.",
          "Relieved at the thought of a simple, automated reminder system.",
        ],
      },
      taskFlows: {
        ai: {
          title: "Adding Reminders with AI",
          subtitle: "Zero manual form entry — scan prescription & verify",
          steps: ["Open the app", "Home page of app", "Choose AI Option", "Add Prescription", "Cross check data", "Reminder Added"],
        },
        manual: {
          title: "Adding Reminders Manually",
          subtitle: "Hands-on control for users who prefer custom input",
          steps: ["Open the app", "Home page of app", "Choose Manual Option", "Fill all Input Fields", "Save Input Fields Data", "Reminder Added"],
        },
      },
      screenWalkthrough: [
        {
          id: "home",
          label: "Home Onboarding",
          title: "Focused Dual-Path Entry",
          annotations: [
            "To ensure a seamless UX, the app's home screen features a simple 4-icon navigation bar and just two primary buttons, allowing users to complete tasks quickly.",
            "The AI-powered Reminders feature enables users to effortlessly create reminders by simply uploading or scanning their prescription report.",
            "The Manual Reminders option serves users who prefer a hands-on, familiar approach over relying on AI.",
          ],
        },
        {
          id: "reminders",
          label: "Reminders & Restock",
          title: "Urgency Hierarchy & Swipe Controls",
          annotations: [
            "A prominent yellow notification toggle allows users to effortlessly enable or disable alerts.",
            "The top teal section surfaces the next 3 upcoming medication doses (Sinarest 2/3, Cetjoint 2/2, Evion 200mg 1/1 at 1:30 PM) with swipe-to-confirm (✓) or skip (×).",
            "Subsequent reminders (Gutokay at 3:00 PM, Roko at 3:30 PM) appear below in calm white cards.",
            "A dedicated Restock Medicines strip (Dolo 650 Tablet, 15 tablets, ₹29 — 12% OFF) lets users reorder before running out.",
          ],
        },
        {
          id: "details",
          label: "Reminder Details",
          title: "Adherence Progress & Quick Edit",
          annotations: [
            "Tapping any medicine card reveals granular tracking: Paracetamol 500mg — Progress 2/45, 1 Tablet, 3x Times a day, 15 Days.",
            "Stat cards highlight adherence motivation (100% Success Rate) and countdown urgency (Next take in 2h 25m).",
            "Users can easily edit any AI-extracted or manual reminder via the top-right pencil icon.",
          ],
        },
        {
          id: "scan",
          label: "AI Scanner & Manual Form",
          title: "Prescription Scan + Inventory Alerts",
          annotations: [
            "Camera viewfinder supports live prescription capture, gallery upload, flash toggle, and an expandable 'Previously Scanned Prescriptions' drawer.",
            "Manual Add Reminder captures medicine name, unit (Pills), frequency (Once / Twice / Thrice / More), time, dose, and optional inventory threshold ('Remind me when 10 pills remain out of 30').",
          ],
        },
      ],
      designSystem: {
        colors: [
          { name: "Dark Cyan", hex: "#00897B", role: "Primary actions & upcoming focus" },
          { name: "Hunyadi Yellow", hex: "#FFB74D", role: "Alerts, toggle & brand mark" },
          { name: "White", hex: "#FFFFFF", role: "Clean clinical surfaces" },
          { name: "Eerie Black", hex: "#121C1B", role: "Primary high-contrast copy" },
          { name: "Dim Gray", hex: "#696B79", role: "Secondary labels & metadata" },
        ],
        grid: { columns: 6, type: "Stretch", margin: "16px", gutter: "8px" },
        typography: {
          font: "Figtree",
          weights: ["Bold", "Semibold", "Medium", "Regular"],
          scale: [
            { name: "Heading 1", size: "24 px", lineHeight: "36 px" },
            { name: "Heading 2", size: "20 px", lineHeight: "28 px" },
            { name: "Body - Large", size: "18 px", lineHeight: "24 px" },
            { name: "Body - Regular", size: "16 px", lineHeight: "24 px" },
            { name: "Body - Small", size: "14 px", lineHeight: "22 px" },
            { name: "Caption", size: "12 px", lineHeight: "16 px" },
            { name: "BUTTON", size: "16 px", lineHeight: "24 px" },
          ],
        },
      },
      conclusion:
        "This product idea is highly relevant in today's fast-paced world, where many people struggle to manage their medications due to busy schedules and work commitments. The biggest challenge isn't just having the medications, but taking them at the right time as prescribed. By combining AI prescription scanning, editable accuracy checks, and inventory-aware restocking, MedTrack helps prevent missed doses and improper usage—promoting better overall well-being.",
    },
  },
  {
    id: "harvestly",
    slug: "harvestly",
    order: "02",
    title: "Harvestly",
    fullTitle: "Harvestly: Freshness You Can Taste!",
    tagline: "Reimagining urban fresh-produce e-grocery to cut discovery-to-checkout friction from 9 steps down to 5.",
    category: "Mobile App · Quick Commerce",
    filterGroup: "mobile",
    status: "Done",
    accent: "#2E7D32",
    keyMetric: "Checkout reduced from 9 steps to 5 (44% fewer steps)",
    tags: ["UI/UX", "App Design", "Figma", "Figma Animations", "Brand", "User Research"],
    summary:
      "A freshness-first mobile grocery experience for urban shoppers seeking hygienic fruits, vegetables, and spices with transparent billing and 10-minute delivery tracking.",
    harvestly: {
      problemStatement:
        "Urban users often struggle to get fresh, hygienic fruits, vegetables, and spices with a seamless online shopping experience. Traditional e-grocery apps are cluttered, lack emotional connection with freshness, or have poor categorization and delivery address flows.",
      uxObjectives: [
        "Build trust around freshness and quality.",
        "Ensure ease of navigation and quick checkout.",
        "Minimize cognitive load while browsing or adding products.",
        "Simplify location and payment processes.",
      ],
      designProcess: [
        { step: "01", name: "Research", activities: ["Google Forms Survey", "E-Grocery Audit"] },
        { step: "02", name: "Analyze", activities: ["Checkout Friction Mapping", "IA Audit"] },
        { step: "03", name: "Ideate", activities: ["5-Step Flow Streamlining", "Smart Location"] },
        { step: "04", name: "Design", activities: ["12 Paper Wireframes", "Brand System", "Hi-Fi UI"] },
        { step: "05", name: "Iteration", activities: ["Figma Animations", "Pricing Clarity"] },
      ],
      keyOutcomes: [
        { metric: "9 → 5", title: "Streamlined Checkout Steps", desc: "Reduced steps from discovery to checkout from 9 down to 5 — cutting drop-off friction by 44%." },
        { metric: "100%", title: "Transparent Bill Breakdown", desc: "Increased clarity on discounts, item totals, delivery (₹30), and handling charges (₹11) before payment." },
        { metric: "Lato + Green", title: "Boosted Visual Recall", desc: "Consistent produce iconography, clean category rails, and natural green hierarchy reinforce freshness trust." },
        { metric: "1-Tap GPS", title: "Faster Address Entry", desc: "Auto-detects current location with instant fallback to saved tags (Home, Work, Hotel, Other)." },
      ],
      checkoutComparison: {
        before: [
          "Open cluttered homepage",
          "Search or dig through nested menus",
          "Filter produce manually",
          "Open product & hunt for weight/price",
          "Add to cart & switch tabs",
          "Decipher hidden fees & coupons",
          "Type full delivery address manually",
          "Re-enter payment details",
          "Confirm order",
        ],
        after: [
          "Discover fresh categories & deals immediately",
          "1-tap ADD or quick product inspection",
          "Review transparent cart & bill breakdown",
          "Auto-detect GPS or tap saved address tag",
          "Pay via saved card / UPI & track live (10 min)",
        ],
      },
      uiWalkthrough: [
        {
          id: "homepage",
          step: "01",
          label: "Homepage",
          title: "Freshness-First Discovery",
          description:
            "Bright, vibrant imagery of fruits with headline 'Freshness You Can Taste!' builds immediate trust. Category-wise deals (Fruits, Vegetables, Spices, Top seasonal fruits, Vegan Day Big Sale Up To 50% Off) and a floating cart pill ensure quick scanning.",
        },
        {
          id: "product",
          step: "02",
          label: "Product Detail",
          title: "Confidence & Sticky Action",
          description:
            "Large hero image for freshness assurance (Lemon, 220g–250g, ₹16 vs MRP ₹22, 21% OFF) with expandable product description and Health Benefits (Rich in Vitamin C). 'Add to Cart' always remains accessible.",
        },
        {
          id: "cart",
          step: "03",
          label: "Cart & Billing",
          title: "Zero-Surprise Pricing",
          description:
            "Minimal layout with intuitive quantity toggles (- 1 +), coupon support, and real-time bill breakdown showing Items total (₹65 → ₹51), Delivery charge (₹30), Handling charge (₹11), and Grand total (₹72) clearly.",
        },
        {
          id: "address",
          step: "04",
          label: "Delivery Address",
          title: "Smart GPS & Saved Tags",
          description:
            "Smart location detection ('Use current location' in Gurugram Sector 12) with fallback to manual address input. Users can order for 'Myself' or 'For someone else' and tag saved addresses as Home, Work, Hotel, or Other.",
        },
        {
          id: "payment",
          step: "05",
          label: "Payment & Tracking",
          title: "Trust-Focused Checkout & 10-Min Tracking",
          description:
            "Visually grouped payment methods prioritizing saved cards (Visa •••• 8932, Mastercard •••• 2126) and popular UPI (Paytm, Google Pay, PhonePe). Post-order flow offers instant confirmation, 10-minute live rider map (Gaurav Jamini), tip quick-selects (₹10 / ₹50 / ₹75), and 1-tap reorder history.",
        },
      ],
      tools: [
        { name: "Figma", role: "Design, Component System & Animations" },
        { name: "Notion", role: "Case Study Documentation" },
        { name: "Google Forms", role: "User Research" },
      ],
      designSystem: {
        primaryRationale:
          "Green is ideal for a grocery delivery app because it symbolizes freshness, health, and eco-friendliness. It builds trust, feels natural, and enhances user comfort, making it perfect for showcasing fresh food and promoting a clean, reliable shopping experience.",
        colors: [
          { name: "Fresh Leaf Green", hex: "#2E7D32", role: "Primary brand & freshness cue" },
          { name: "Pure Black", hex: "#000000", role: "Strong headline contrast" },
          { name: "Slate Gray", hex: "#696B79", role: "Metadata, weights & hints" },
          { name: "Pure White", hex: "#FFFFFF", role: "Hygienic produce canvas" },
        ],
        typography: {
          font: "Lato",
          weights: ["Regular", "Medium", "Semi Bold"],
          sizes: ["10 pt", "12 pt", "14 pt", "16 pt", "32 pt"],
        },
        wireframeScreens: [
          "Splash Screen",
          "Phone Onboarding",
          "4-Digit OTP",
          "Home Screen",
          "Category Rail & Product List",
          "Special Deals",
          "Product Details",
          "Cart & Bill Details",
          "Payment Method",
          "Order Confirmation",
          "Order History & Ratings",
          "Live Order Tracking",
        ],
      },
    },
  },
  {
    id: "pawsitively-perfect",
    slug: "pawsitively-perfect",
    order: "03",
    title: "Pawsitively Perfect",
    fullTitle: "Pawsitively Perfect: How Our Pet Buying App Delivers a Purrfect User Experience",
    tagline: "An all-in-one pet marketplace, adoption hub, supplies store, and 24x7 online vet consultation platform.",
    category: "Mobile App · Pet Commerce & Telehealth",
    filterGroup: "mobile",
    status: "Done",
    accent: "#795548",
    keyMetric: "10/10 take pets to vets · 7/10 struggle for 24x7 vet help",
    tags: ["UI/UX", "App Design", "Figma", "Wireframing", "User Research", "Iteration"],
    summary:
      "Research-backed pet ecosystem uniting verified pet buying, shelter adoption, brand-name food & medicine delivery, and 24x7 video vet care.",
    externalLinks: {
      survey: "https://docs.google.com/forms/d/e/1FAIpQLSfJhZdWKPBeCbacXglPIZZhagGQDI5NuZGCIvTOwN_SvNPV7g/viewform?usp=sf_link",
      interviewGuide: "https://docs.google.com/document/d/1h1E7TSzjZBeHA5BFsQvD_JgbLJ3Gkbjn_TWHXJBffkI/edit?usp=sharing",
    },
    pawsitively: {
      problemStatement:
        "How can we make it easier for people to buy pets and accessories online and have them delivered to their doorstep? Additionally, we can help by providing 24x7 online vet services for small consultations and in case of emergency.",
      hypothesis:
        "Although there are options available to locate and buy pets and services locally, it can be difficult to find the best pet breeds at the best price, as well as getting 24x7 vet services.",
      hypothesisPoints: [
        "Visiting different pet shops and breeders to see the availability of pets can be frustrating.",
        "It can be difficult to find rare pets that are available in other parts of the country in local pet shops.",
        "24x7 vet services are not always available for small consultations or in case of an emergency.",
        "It can be challenging to find pets that are available for adoption.",
      ],
      designProcess: [
        { step: "01", name: "Research", activities: ["Play Store Audit", "Google Form Survey", "5 User Interviews"] },
        { step: "02", name: "Analyze", activities: ["Persona (Dr. Anil Khare)", "Affinity Map", "Competitive Matrix"] },
        { step: "03", name: "Ideate", activities: ["User Stories", "4 Core Pillars", "End-to-End User Flows"] },
        { step: "04", name: "Design", activities: ["Moodboard & Brand", "Paper Wireframes", "32 Hi-Fi Screens"] },
      ],
      secondaryResearch: {
        intro: "Audited existing pet apps on the Google Play Store and analyzed real user reviews to uncover systemic trust and usability breakdowns.",
        appsAudited: [
          { name: "Pets Buying & Selling Online", rating: "3.9★", issues: "Reports of advance-payment fraud, prices above market value, and region-locked classifieds." },
          { name: "Pets Market Buy, Sell & Adopt", rating: "3.3★", issues: "Location selection fails when posting pets, sparse listings, and low user trust." },
          { name: "pet & dog - Buy and sell", rating: "3.7★", issues: "Missing search functionality, crashes on launch, and limited breed options." },
        ],
        insights: [
          "People have difficulty finding the best quality breeds of pets.",
          "People become frustrated when traveling long distances to get their pets.",
          "There is difficulty in finding the perfect pet for adoption.",
          "Many apps have a poor interface and do not work properly.",
          "People find 24x7 vet services useful for small consultations and in case of an emergency.",
        ],
      },
      surveyStats: [
        { ratio: "7/10", pct: 70, label: "Owns a pet" },
        { ratio: "10/10", pct: 100, label: "Takes their pet to a vet for checkups" },
        { ratio: "6/10", pct: 60, label: "Face problems with vet services" },
        { ratio: "7/10", pct: 70, label: "Face problems getting 24x7 vet assistance" },
        { ratio: "6/10", pct: 60, label: "Buy accessories from local shops" },
        { ratio: "6/10", pct: 60, label: "Buy pet food locally (limited variety)" },
      ],
      samplingDecisions: [
        "Random participants selected above 18 years of age",
        "Different age groups targeted to gather diverse perspectives",
        "Conducted 5 in-depth user interviews",
      ],
      interviewInsights: [
        "Majority of people found it difficult to find the best breed of pet at the best price.",
        "Half of them are busy with their job so they don't have time to travel much.",
        "All participants were in favor of getting 24x7 online vet services.",
        "Participants found pet adoption handy as it helps provide a great life and shelter to animals in need.",
      ],
      persona: {
        name: "Dr. Anil Khare",
        age: "72 years old",
        occupation: "Surgeon",
        petName: "Limi",
        quote: "Pet is not just an animal. It is family.",
        bio: "Dr. Anil Khare is a surgeon by profession and loves to have a dog buddy always by his side. He has been with pet dogs since his childhood and he owns three special breeds of dogs, providing them one of the best ways of living possible.",
        traits: [
          "Less introvert",
          "Loves dogs by his side",
          "Frustrated with finding a pure breed of pet in his hometown",
          "Since he is older, he cannot travel much to get services for his dogs",
        ],
      },
      affinityMap: {
        "Everyday Activities": [
          "I love to spend time with pets in my day activities. I am working from home and I live alone with 3 pets.",
        ],
        "Behavior & Motivations": [
          "Concerned about people getting crossbreed pets which they only discover when their pets reach ~4 months old.",
          "People are paying very high for getting a new pet but still not getting the best breed at the best price.",
          "It is difficult to find vet services in case of an emergency at night.",
        ],
        "Goals & Needs": [
          "Don't want to pay more than a pet's value without assurance of breed quality.",
          "Want to adopt some pets, but it is difficult to find one.",
          "Need a service where an individual can reach out from home during an emergency for immediate consultation.",
        ],
        Frustrations: [
          "Poor quality breeds of pets at extremely high prices.",
          "Difficult to find rare pets or exotic pets.",
          "Don't want to travel much while staying busy with business at home.",
        ],
      },
      competitiveAnalysis: {
        competitors: ["Pets buying & selling", "Pets Market", "Pet & dog", "Pets (Ours)"],
        rows: [
          { feature: "Pet shop", values: [true, true, false, true] },
          { feature: "Food and accessories", values: [false, false, false, true] },
          { feature: "24x7 vet", values: [false, false, false, true] },
          { feature: "Pet adoption", values: [false, true, false, true] },
        ],
      },
      userStories: [
        "I want to buy a pet and get it delivered to my place without traveling.",
        "I want to get vet services to make small consultations from home.",
        "I want a place where I can browse between different pets and adopt the one that feels perfect for me.",
        "I don't want to travel much to get small things for my pet while busy with business activities from home.",
      ],
      features: [
        { title: "Buy Pet", desc: "Choose your favorite pet from dedicated categories (Dogs, Cats, Reptiles, Rodents, Birds) with breed transparency." },
        { title: "Buy Food & Accessories", desc: "Shop top brands (Pedigree, Royal Canin, Zoetis, Virbac, Me-O, Intas, MSD Animal Health) with coupons like SAVE25 (25% off up to ₹120)." },
        { title: "Pet Adoption", desc: "Browse adoptable companions (Max, Cora, Bruno, Ruffy, Chase, Sushie) to give animals a shelter without purchase fees." },
        { title: "24x7 Vet Services", desc: "Instant chat & live video consultations (Dr. Kapoor Vet Services, 4.6★ / 2,365 reviews, ₹360) for quick advice or night emergencies." },
      ],
      userFlow: {
        entry: ["Splash Screen", "User Onboarding (Google / Facebook / Phone + OTP)", "Home Page"],
        branches: [
          { name: "Buy Pet", steps: ["Category & List", "Buy Pet", "Check Out", "Check Out with Offer", "Payment Method"] },
          { name: "Food & Accessories", steps: ["Category & List", "Buy Item", "Check Out", "Check Out with Offer", "Payment Method"] },
          { name: "24x7 Vet", steps: ["Choose Pet Type", "Enter Pet Details", "Chat with Vet", "Video Call"] },
          { name: "Pet Adoption", steps: ["Choose Pet", "Adopt Pet"] },
        ],
      },
      designSystem: {
        primaryRationale:
          "Brown is a great primary color for a pet app because it feels natural, warm, and trustworthy. It reflects the earthy tones found in many pets, creating a familiar and comforting vibe. Brown also suggests reliability and pairs well with soft or vibrant tones for both emotional connection and clean UI design.",
        colors: [
          { name: "Warm Earthy Brown", hex: "#795548", role: "Warmth, trust & primary CTAs" },
          { name: "Pure Black", hex: "#000000", role: "Primary typography" },
          { name: "Slate Gray", hex: "#696B79", role: "Secondary text & captions" },
          { name: "Pure White", hex: "#FFFFFF", role: "Clean cards & breathing room" },
        ],
        typography: {
          font: "Roboto",
          weights: ["Regular", "Medium", "Semi Bold"],
          sizes: ["10 pt", "12 pt", "14 pt", "16 pt", "32 pt"],
        },
      },
      conclusion:
        "This product addresses the hardest part of getting a pet—not just buying one, but finding the best breed at the best price without long-distance travel. Alongside 24x7 online emergency vet consultancy and effortless adoption, the platform also creates an online growth opportunity for underrated pet dealers and breeders.",
    },
  },
  {
    id: "specscart",
    slug: "specscart",
    order: "04",
    title: "Specscart.co.uk Redesign",
    fullTitle: "Specscart.co.uk Redesign — Heuristic Evaluation",
    tagline: "UX-first homepage overhaul of a fast-growing UK eyewear startup backed by a 6-section heuristic evaluation.",
    category: "Web Redesign · Heuristic Evaluation",
    filterGroup: "web",
    status: "Done",
    accent: "#0D9488",
    keyMetric: "6 homepage sections audited & redesigned for clarity & conversion",
    tags: ["UI/UX", "Web Design", "Heuristic Evaluation", "Figma", "User Research", "Iteration"],
    summary:
      "A timed design challenge for Specscart's hiring team focused squarely on UX clarity, visual hierarchy, scannability, and interactive affordances over surface decoration.",
    liveSiteUrl: "http://specscart.co.uk/",
    specscart: {
      about:
        "Specscart is one of the fastest-growing eyewear startups in the UK, revolutionizing the industry by changing the way people perceive glasses. Their mission is to transform eyeglasses from being just an instrument for sight correction into a fast-moving fashion accessory and a mode of digital protection.",
      role: "After receiving a call from Specscart's HR and having several phone conversations, I was assigned a timed design task: redesign the Specscart website with a focus on user experience rather than purely user interface design. I created a structured heuristic evaluation document to explain every design decision.",
      audits: [
        {
          id: "landing",
          number: "01",
          title: "The Landing Page",
          findings: [
            "The Login and Sign up buttons should be made bigger and more prominent to help users log in and sign up more easily.",
            "The first screen's two split sections, each showing different functions, can be confusing as attention is divided in two.",
            "The heading '24hr dispatch & Venture Further 2018' is unclear in terms of which label belongs to which of the two card functions.",
            "If two card functions and icons showcase distinct features, they should follow a consistent visual pattern so users scan them effortlessly.",
          ],
          beforeSummary:
            "Split 2-column hero mixing Easter campaign, Blue Light card, Try-at-Home card, tiny top-bar Login/Register links, and ambiguous award/dispatch attribution.",
          afterSummary:
            "Single focused navigation bar with prominent outlined Log In & solid green Sign Up buttons, full-width green 'Free Shipping & 24 hour Dispatch. Even on weekends!' banner, and unified 'Summertime Hues' hero with Glasses & Sunglasses pill CTAs.",
        },
        {
          id: "style",
          number: "02",
          title: "The Choose Style Section",
          findings: [
            "The 'Choose Style' section appears like ordinary inline text rather than a primary shopping feature, making it easy for users to overlook while scanning.",
          ],
          beforeSummary: "Flat text strip: 'Choose Style | Clip-on Round Rectangular Rimless Cat Eye Wayfarer Halfrim Aviator Square'.",
          afterSummary: "Interactive horizontal carousel ('Choose your style — From our hottest collection') with circular < / > arrows and scannable frame silhouette cards.",
        },
        {
          id: "offers",
          number: "03",
          title: "The Offers Section",
          findings: [
            "The paragraph titled 'Buy Glasses Online with the Best Offers' buries three high-value selling points inside dense body copy instead of surfacing them as scannable highlights.",
          ],
          beforeSummary: "Long paragraph burying '50% less prices', '24hr delivery', and 'no hidden costs' inside prose above heavy purple promotional banners.",
          afterSummary:
            "Three bold scannable value pillars ('50% less prices', '24hr delivery', 'No hidden cost'), clean product photo CTAs ('Order now', 'Shop now'), and separated coating perks ('Anti Glare | Anti UV | Anti Scratch').",
        },
        {
          id: "videos",
          number: "04",
          title: "The Videos Section",
          findings: [
            "Text alignment, thumbnails, and CTA buttons in the 'Superheroes who Make Your Designer Frames' video section lack visual balance and can be reorganized for cleaner readability.",
          ],
          beforeSummary: "5 small horizontal thumbnails underneath the player, left-aligned paragraph, and awkwardly stacked vertical Glasses/Sunglasses buttons.",
          afterSummary:
            "Balanced teal video container with a 4-item vertical thumbnail rail beside the main player, clean center-aligned story copy, and side-by-side Glasses & Sunglasses buttons.",
        },
        {
          id: "faqs",
          number: "05",
          title: "The FAQs Section",
          findings: [
            "Accordion dropdown rows currently use a plus (+) icon; switching to a downward chevron arrow improves affordance and matches standard dropdown mental models.",
          ],
          beforeSummary: "7 sharp-bordered rectangular FAQ rows using '+' icons.",
          afterSummary: "Rounded pill-shaped FAQ accordions with clear downward chevron (⌄) indicators and generous vertical breathing room.",
          sampleFaqs: [
            "What is the process to buy online glasses in the UK?",
            "Why online designer glasses are cost-effective?",
            "Can I try glasses on Specscart website?",
            "Can I select frames and glasses on Specscart website?",
            "What are the benefits if you buy glasses online in the UK?",
          ],
        },
        {
          id: "footer",
          number: "06",
          title: "The Footer",
          findings: [
            "The footer hierarchy was refined to balance newsletter capture, brand anchor, social icons, and 5 structured navigation columns.",
          ],
          beforeSummary: "Left logo, center newsletter, 6 social icons, dense 6+ link columns with '+ More', and heavy left-aligned brand/payment blocks.",
          afterSummary:
            "Symmetrical top bar (newsletter left, centered Specscart mark, 4 circular social buttons right), clean 5-column IA (Glasses, Lenses, Services, Help & FAQs, About us), and centered Brands & legal links.",
        },
      ],
      conclusion:
        "Most of the usability, hierarchy, and affordance problems identified in the heuristic evaluation were systematically resolved within a very limited timeframe—turning a visually crowded storefront into a calm, high-clarity shopping journey.",
    },
  },
  {
    id: "days-ahead",
    slug: "days-ahead",
    order: "05",
    title: "Days Ahead",
    fullTitle: "Days Ahead — Clinical Haircare Storefront",
    tagline:
      "Designing a fast, editorial D2C haircare shopping experience built around 5-minute rituals, clinical proof, and strict adherence to brand guidelines.",
    category: "Live Project · D2C Clinical Haircare",
    filterGroup: "live",
    status: "Live",
    accent: "#F8485E",
    keyMetric: "Shipped live at daysahead.in · 10 SKUs & 5 curated routines",
    tags: ["Live Product", "Brand Guidelines", "E-Commerce UX", "Shopify", "Design Systems", "Conversion"],
    summary:
      "A direct-to-consumer clinical haircare & scalp-care storefront tailored for fast-paced urban Indian lifestyles—uniting bold coral-and-cream editorial typography, 5-minute ritual discovery, and raw trialist proof.",
    liveSiteUrl: "https://daysahead.in/",
    liveSiteLabel: "Visit daysahead.in ↗",
    roleLabel: "Product Designer · Brand-Aligned UX/UI",
    liveProject: {
      productOverview:
        "Days Ahead is an Indian clinical-grade haircare and scalp-care D2C brand formulated for fast-paced lives. Built around the core promise that no product should take more than 5 minutes a day, the storefront serves busy urban consumers dealing with hair fall, thinning, oily scalp, and dandruff—combining dermatologist-developed active percentages (7%–19% actives) with transparent, untouched user results.",
      myRole:
        "My role was to design the end-to-end digital storefront by faithfully following Days Ahead's brand guidelines. I translated the brand's signature coral-pink (#F8485E), warm cream (#FFFCF0), deep espresso (#3A1E1E), mixed Ivy Mode italic serif + Scale Variable sans typography, hexagonal active badges, and '/' slash editorial motifs into a cohesive, conversion-focused shopping experience across desktop and mobile.",
      highlights: [
        {
          metric: "≤ 5 Min",
          title: "Ritual-First Positioning",
          desc: "Structured product discovery around quick 2- and 5-minute daily rituals rather than overwhelming multi-step routines.",
        },
        {
          metric: "10 SKUs",
          title: "Singles & Routine Bundles",
          desc: "Balanced 5 flagship singles with 5 curated 2-step & 2-month routine bundles to boost average order value effortlessly.",
        },
        {
          metric: "16 Stories",
          title: "Proof Over Puff UGC",
          desc: "Designed an interactive vertical trialist video carousel and Day 1 → Day 210 before/after comparison slider to anchor trust.",
        },
        {
          metric: "1-Tap Cart",
          title: "Frictionless Slide-Over Cart",
          desc: "Instant add-to-cart confirmation, live threshold offer bar (5% off above ₹1,199), savings tags, and rapid checkout flow.",
        },
      ],
      designPillars: [
        {
          num: "01",
          title: "Translating Brand Guidelines into Scalable UI",
          body: "Applied Days Ahead's inline italic serif + bold uppercase sans rhythm consistently across hero slides, ritual cards, and PDP headings—paired with double-bordered hexagonal active badges (11% Actives, 16% Actives, 5-Min Ritual) that make clinical potency scannable at a glance.",
        },
        {
          num: "02",
          title: "Concern-Led Navigation & Quick Ritual Discovery",
          body: "Organized the catalog into clean concern pathways (Hairgrowth & Density, Scalp Exfoliation, All Products) behind a minimalist '///' slide-out drawer and a 4-column 'Find your quick ritual' carousel with direct Add-to-Cart pills.",
        },
        {
          num: "03",
          title: "Interactive Clinical Proof & Editorial Storytelling",
          body: "Turned brand credibility into interactive moments: a 3-pillar philosophy switcher (/ Quick-Use Formulas, // Exceptional Ingredients, /// Proof over Puff), 16 real trialist UGC reels, and an untouched before/after scalp comparison slider.",
        },
        {
          num: "04",
          title: "High-Clarity Product Detail & Cart Conversion",
          body: "Structured the PDP with vertical gallery rails, transparent MRP savings, Judge.me verified reviews, '/' problem-solution bullets, and outlined coral accordions (Benefits, Key Ingredients, How to Use) feeding directly into a savings-first slide-over cart.",
        },
      ],
      brandSystem: {
        rationale:
          "Days Ahead balances clinical credibility with warm, energetic optimism—replacing sterile white lab tropes with warm cream surfaces (#FFFCF0), deep espresso copy (#3A1E1E), and bold coral-pink accents (#F8485E) that guide eye flow straight to key actions and proof badges.",
        colors: [
          { name: "Brand Coral-Pink", hex: "#F8485E", role: "Primary CTAs, sticky nav & highlights" },
          { name: "Deep Espresso", hex: "#3A1E1E", role: "Headlines, body ink & hero CTA" },
          { name: "Warm Cream", hex: "#FFFCF0", role: "Editorial storefront & cart canvas" },
          { name: "Blush Peach", hex: "#F3D8BC", role: "Announcement bar & savings tags" },
        ],
        headingFont: "Ivy Mode (Italic Editorial Serif) + Scale Variable (Bold Sans)",
        bodyFont: "Scale Variable & Inter",
        signatureMotifs: [
          "Inline serif + sans heading pairings",
          "Double-bordered hexagonal active badges",
          "Editorial slash bullets (/ · // · ///)",
          "Full-pill 999px coral & espresso CTAs",
        ],
      },
      screens: [
        {
          id: "hero",
          label: "01 · Homepage Hero",
          title: "Full-Bleed Editorial Hero & Brand Statement",
          caption: "High-impact launch carousel with transparent-to-coral sticky navigation, espresso pill CTA, hexagonal NEW LAUNCH badge, and mixed serif/sans positioning statement.",
        },
        {
          id: "rituals",
          label: "02 · Ritual Carousel",
          title: "Find Your Quick Ritual — Product Discovery",
          caption: "4-column horizontal product rail showcasing active percentage hexagons, verified star ratings, MRP savings, and 1-tap coral ADD TO CART pills.",
        },
        {
          id: "proof",
          label: "03 · Proof Over Puff",
          title: "Real Trialist UGC Video Carousel",
          caption: "Interactive vertical video showcase spotlighting real pre-launch users, honest quotes, and direct product links.",
        },
        {
          id: "results",
          label: "04 · Clinical Results",
          title: "Interactive Before / After Results Slider",
          caption: "Untouched Day 1 → Day 55 → Day 210 hairline & scalp comparison slider with product tab switching.",
        },
        {
          id: "pdp",
          label: "05 · Product Detail",
          title: "High-Trust PDP & Scannable Ritual Breakdown",
          caption: "2-column desktop PDP pairing vertical studio gallery, clinical proof callouts, '/' benefit bullets, and coral-outlined detail accordions.",
        },
      ],
      conclusion:
        "By staying tightly anchored to Days Ahead's visual identity while simplifying every discovery, proof, and checkout interaction, the live storefront turns clinical haircare science into an approachable, high-trust 5-minute shopping experience.",
    },
  },
  {
    id: "skinq",
    slug: "skinq",
    order: "06",
    title: "SKINQ",
    fullTitle: "SKINQ — Dermatologist-Formulated Skincare",
    tagline:
      "Crafting a science-first clinical skincare storefront and AI diagnostic journey for Indian skin, designed strictly in alignment with SKINQ's brand guidelines.",
    category: "Live Project · Clinical Skincare & AI",
    filterGroup: "live",
    status: "Live",
    accent: "#197CBD",
    keyMetric: "Shipped live at skinq.com · 33 SKUs, 15 kits & MyQ [AI]",
    tags: ["Live Product", "Brand Guidelines", "Clinical UX", "AI Diagnostic", "E-Commerce", "Design Systems"],
    summary:
      "A live clinical skincare platform co-founded by dermatologist Dr. Chytra V Anand ('The Math of Beauty™')—combining in-vivo lab proof, concern-based discovery, and AI-powered skin assessment for Indian skin.",
    liveSiteUrl: "https://www.skinq.com/",
    liveSiteLabel: "Visit skinq.com ↗",
    roleLabel: "Product Designer · Brand-Aligned UX/UI",
    liveProject: {
      productOverview:
        "SKINQ ('The Math of Beauty™') is a dermatologist-formulated Indian clinical skincare brand co-founded by Dr. Chytra V Anand. Engineered specifically for melanin-rich Indian skin and humid, polluted climates, SKINQ pairs 100% cruelty-free human in-vivo lab testing with its MyQ [AI] Skin Assessment to help customers diagnose concerns first and build barrier-safe routines across 33 SKUs and 15 curated kits.",
      myRole:
        "My role was to design the live digital product experience by strictly following SKINQ's brand guidelines—translating its 'Clinical Lab meets Modern D2C' aesthetic (pure white & neutral #EFEFEF architecture, Blauer Nue + Montserrat typography, crisp 0px editorial buttons, graph-paper product framing, and color-coded concern accents) into high-trust discovery, AI diagnostic, and PDP conversion flows.",
      highlights: [
        {
          metric: "33 SKUs",
          title: "Structured Clinical Catalog",
          desc: "Organized 33 treatments and 15 routine kits cleanly across Concerns, Product Type, and Range navigation pathways.",
        },
        {
          metric: "In-Vivo",
          title: "Quantified Lab Proof",
          desc: "Surfaced third-party clinical metrics (+62% instant hydration, +11.7% barrier improvement) right inside cards and PDPs.",
        },
        {
          metric: "MyQ [AI]",
          title: "Diagnose First, Then Treat",
          desc: "Designed clear entry journeys into the AI Skin Assessment connecting selfie/climate telemetry to tailored routines.",
        },
        {
          metric: "5 Pillars",
          title: "Interactive Proof Accordion",
          desc: "Transformed dense dermatological philosophy into an expandable vertical-pill accordion ('Proof Over Promise').",
        },
      ],
      designPillars: [
        {
          num: "01",
          title: "Faithful Execution of Clinical Brand Guidelines",
          body: "Maintained SKINQ's disciplined lab-minimalist language—pairing sharp 0px editorial brand CTAs, Blauer Nue headlines, circular 'Formulated by Dermatologist' seals, subtle graph-paper bottle backdrops, and concern-specific color coding (Clinical Blue for Hydration, Teal for Acne, Amber for Sun/Brightening).",
        },
        {
          num: "02",
          title: "Proof Over Promise — Interactive Credibility",
          body: "Instead of burying clinical standards in long paragraphs, structured SKINQ's five core pillars (In-Vivo Tested, Dermat Formulation, Ingredient Precision, Barrier Longevity, Minimal Actives) into an interactive vertical-pill accordion that invites exploration.",
        },
        {
          num: "03",
          title: "Concern-Led & AI-Guided Product Discovery",
          body: "Built clear bridges from skin etiology ('Different Concerns Need Different Logic' — Acne, Pigmentation, Barrier Compromise) and the MyQ [AI] diagnostic showcase directly to targeted treatments and routine bundles.",
        },
        {
          num: "04",
          title: "Science-Backed Product Detail Architecture",
          body: "Engineered the PDP around radical transparency: floating active-ingredient capsules above the fold, visual bundle upsell cards, quantified in-vivo metric tiles, expandable lab-report accordions, and an AM/PM routine builder with inline add-to-cart.",
        },
      ],
      brandSystem: {
        rationale:
          "SKINQ's visual system embodies 'Where Beauty Meets Logic'—high-contrast ink black and crisp neutral #EFEFEF surfaces establish dermatological authority, while cool seafoam (#AFD0D5) and range-specific clinical accents differentiate Hydration, Acne, and Brightening formulas cleanly.",
        colors: [
          { name: "Clinical Blue", hex: "#197CBD", role: "Hydration range, badges & lab proof" },
          { name: "Seafoam Mist", hex: "#AFD0D5", role: "Target strips, clinical highlights & tags" },
          { name: "Ink Black", hex: "#000000", role: "Marquee bar, headings & 0px CTAs" },
          { name: "Lab Neutral", hex: "#EFEFEF", role: "Concern cards, pills & PDP surfaces" },
        ],
        headingFont: "Blauer Nue (Medium & SemiBold)",
        bodyFont: "Montserrat & Inter",
        signatureMotifs: [
          "Sharp 0px brand CTAs + 8px e-commerce controls",
          "Subtle graph-paper studio bottle framing",
          "Circular 'Formulated by Dermatologist' seals",
          "Color-coded packaging & range tokens",
        ],
      },
      screens: [
        {
          id: "hero",
          label: "01 · Storefront Hero",
          title: "Clinical Storefront & Offer Carousel",
          caption: "Top dermat marquee, utility search & wallet header, 4-pillar navigation, and clean lab-styled promotional hero showcasing hero formulations.",
        },
        {
          id: "proof",
          label: "02 · Proof Over Promise",
          title: "Interactive Vertical-Pill Philosophy Accordion",
          caption: "Expandable 5-pillar clinical credibility module explaining In-Vivo human testing, dermat formulation, and barrier longevity.",
        },
        {
          id: "bestsellers",
          label: "03 · Product Shelf",
          title: "Tried. Tested. Trusted. — Merchandising Grid",
          caption: "Multi-column product cards combining In-Vivo Tested badges, dermatologist seals, seafoam Targets strips, ratings, and 1-click Add to Cart.",
        },
        {
          id: "concerns",
          label: "04 · Concern Logic",
          title: "Different Concerns Need Different Logic",
          caption: "3-column etiology cards guiding users from Acne, Pigmentation, and Barrier Compromise straight to dermatologist-matched collections.",
        },
        {
          id: "ai",
          label: "05 · MyQ [AI]",
          title: "Diagnose First. Then Treat. — AI Skin Assessment",
          caption: "Editorial split showcase introducing ChytraAI computer-vision skin scoring and personalized climate-aware routines.",
        },
        {
          id: "pdp",
          label: "06 · Clinical PDP",
          title: "Moisture Balm PDP — Actives & Bundle Selector",
          caption: "Floating active-ingredient capsules, visual kit upsells, quantified in-vivo clinical results, and lab-tested transparency.",
        },
      ],
      conclusion:
        "Designing within SKINQ's disciplined clinical brand guidelines allowed science and usability to work in lockstep—giving shoppers immediate diagnostic clarity, lab-backed trust, and effortless routine building on a live production storefront.",
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
