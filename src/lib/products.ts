export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  price: number;
  compareAtPrice?: number;
  category: "Workout Logs" | "Strength & Analytics" | "Bundles";
  badge: string;
  isFeatured: boolean;
  isBestseller?: boolean;
  shortDescription: string;
  description: string;
  features: string[];
  formats: string[];
  compatibleApps: string[];
  idealFor: string[];
  deliverables: string[];
  previewVariant: "workout-log" | "progress-tracker" | "essentials-bundle";
  externalCheckoutUrl?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "prod_workout_log",
    slug: "the-workout-log",
    title: "The Workout Log",
    subtitle: "Clean daily & weekly training structure",
    price: 9,
    category: "Workout Logs",
    badge: "Essential",
    isFeatured: true,
    shortDescription:
      "Track exercises, sets, reps, and weights in seconds without bloated fitness apps.",
    description:
      "Built for lifters who want clarity on the gym floor. The Workout Log gives you an uncluttered system to record exercise names, sets, repetitions, working weights, and session notes—plus weekly workout planning so you never walk into the gym guessing.",
    features: [
      "Exercise name tracking with muscle group tags",
      "Sets and repetitions grid with warm-up vs. working sets",
      "Weight tracking in kg or lbs",
      "Workout date & session duration log",
      "Daily workout records with readiness notes",
      "Weekly workout planning split template",
    ],
    formats: ["Microsoft Excel (.xlsx)", "Google Sheets", "Printable PDF (A4 & US Letter)"],
    compatibleApps: [
      "Microsoft Excel",
      "Google Sheets (Mobile & Web)",
      "Apple Numbers",
      "Any PDF Reader / GoodNotes",
    ],
    idealFor: ["Beginners", "Busy lifters", "Minimalist gym routines"],
    deliverables: [
      "RepForge-Workout-Log-v1.0.xlsx",
      "RepForge-Workout-Log-Printable.pdf",
      "Google-Sheets-Copy-Link.txt",
    ],
    previewVariant: "workout-log",
  },
  {
    id: "prod_progress_tracker",
    slug: "progress-tracker",
    title: "Progress Tracker",
    subtitle: "Automated PRs, volume & strength charts",
    price: 12,
    category: "Strength & Analytics",
    badge: "Featured",
    isFeatured: true,
    shortDescription:
      "Monitor personal bests, weekly volume, and progressive overload automatically.",
    description:
      "Designed for intermediate and advanced lifters focused on measurable strength gains. Log your working sets and watch automated formulas calculate estimated 1RM, total weekly tonnage, personal best records, and clear progression charts.",
    features: [
      "Automatic personal best (PR) & estimated 1RM records",
      "Strength improvement tracking week-over-week",
      "Weekly progress reports across push, pull & legs",
      "Searchable exercise history by movement",
      "Automated workout volume (tonnage) tracking",
      "Built-in visual progress charts",
    ],
    formats: ["Microsoft Excel (.xlsx)", "Google Sheets"],
    compatibleApps: ["Microsoft Excel", "Google Sheets (Mobile & Web)", "LibreOffice Calc"],
    idealFor: ["Intermediate lifters", "Advanced lifters", "Strength & hypertrophy blocks"],
    deliverables: [
      "RepForge-Progress-Tracker-v1.0.xlsx",
      "Google-Sheets-Copy-Link.txt",
      "Quick-Start-Setup-Guide.pdf",
    ],
    previewVariant: "progress-tracker",
  },
  {
    id: "prod_gym_essentials_bundle",
    slug: "gym-essentials-bundle",
    title: "Gym Essentials Bundle",
    subtitle: "Complete all-in-one training & habit system",
    price: 19,
    compareAtPrice: 28,
    category: "Bundles",
    badge: "Flagship · Bestseller",
    isFeatured: true,
    isBestseller: true,
    shortDescription:
      "Our flagship suite combining the Workout Log, Progress Tracker, Habit Tracker, and Goal Planner.",
    description:
      "Everything you need to plan your training block, stay consistent outside the gym, and review monthly strength gains. The Gym Essentials Bundle unifies our Workout Log and Progress Tracker with daily habit tracking, weekly split planning, monthly progress summaries, and a structured fitness goal planner.",
    features: [
      "Complete Workout Log (Excel, Google Sheets & PDF)",
      "Progress Tracker with automated PR & volume charts",
      "Daily Habit Tracker (steps, hydration, sleep, protein)",
      "Weekly Workout Planner for 3–6 day training splits",
      "Monthly Progress Summary dashboard",
      "Fitness Goal Planner with 12-week milestone targets",
    ],
    formats: ["Microsoft Excel (.xlsx)", "Google Sheets", "Printable PDF Pack"],
    compatibleApps: [
      "Microsoft Excel",
      "Google Sheets (Mobile & Web)",
      "Apple Numbers",
      "GoodNotes / Notability / Print",
    ],
    idealFor: [
      "Beginners to advanced lifters",
      "Fitness enthusiasts",
      "Personal trainers & coaches",
    ],
    deliverables: [
      "RepForge-Gym-Essentials-Master.xlsx",
      "RepForge-Printable-Bundle-Pack.pdf",
      "RepForge-Habit-and-Goal-Planner.xlsx",
      "Google-Sheets-Suite-Links.txt",
    ],
    previewVariant: "essentials-bundle",
    externalCheckoutUrl: "https://whop.com/asta-335e/repforge-gym-tracker-bundle/",
  },
];

export const COUPONS: Record<string, { discountPercent: number; label: string }> = {
  REPFORGE10: { discountPercent: 10, label: "10% welcome discount" },
  STRENGTH15: { discountPercent: 15, label: "15% bundle promo" },
};

export const BENEFITS = [
  {
    title: "Zero Subscriptions, Forever Yours",
    description:
      "Pay once in USD and own your trackers outright. No monthly app fees, locked exports, or surprise paywalls.",
  },
  {
    title: "Built for Progressive Overload",
    description:
      "See your exact previous weights, reps, and total volume before every set so adding 2.5 kg or 1 rep is effortless.",
  },
  {
    title: "Works Everywhere You Train",
    description:
      "Open smoothly in Google Sheets on your phone at the rack, Excel on your laptop, or print the clean PDF for a gym binder.",
  },
  {
    title: "Fast Setup in Under 2 Minutes",
    description:
      "Instant digital download right after checkout. Duplicate the template, pick your split, and log your first session today.",
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Your Tracker",
    description:
      "Pick The Workout Log ($9), Progress Tracker ($12), or the complete Gym Essentials Bundle ($19).",
  },
  {
    step: "02",
    title: "Secure Instant Checkout",
    description:
      "Complete your one-time USD purchase from anywhere in the world—US, UK, Canada, Australia, India, and beyond.",
  },
  {
    step: "03",
    title: "Download & Train With Intention",
    description:
      "Access your Excel, Google Sheets, and PDF files immediately on the confirmation screen and in My Downloads.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Marcus Holloway",
    location: "Austin, United States",
    role: "Intermediate Lifter · Gym Essentials Bundle",
    quote:
      "I cancelled two fitness apps after buying the Gym Essentials Bundle. Having my bench and squat volume plotted cleanly in Sheets keeps me locked in every week.",
  },
  {
    name: "Priya Nair",
    location: "Bengaluru, India",
    role: "Strength & Conditioning Enthusiast · Progress Tracker",
    quote:
      "Zero clutter. On the gym floor I just check last Tuesday's weight, log my sets, and immediately see my weekly tonnage trend.",
  },
  {
    name: "Callum Reid",
    location: "Melbourne, Australia",
    role: "Personal Trainer · Gym Essentials Bundle",
    quote:
      "I use the printable workout log and weekly planner templates for onboarding new clients. Simple, sharp, and immediately understandable.",
  },
];

export const FAQS = [
  {
    question: "How do I receive my trackers after purchasing?",
    answer:
      "Immediately after checkout you are redirected to Payment Success with direct download access, and your files remain available anytime on the My Downloads page.",
  },
  {
    question: "Do I need paid Microsoft Excel to use RepForge templates?",
    answer:
      "No. Every spreadsheet product includes both a Microsoft Excel (.xlsx) file and a one-click Google Sheets template copy link (free with any Google account). The Workout Log and Bundle also include printable PDFs.",
  },
  {
    question: "Can I use kilograms (kg) or pounds (lbs)?",
    answer:
      "Yes. All RepForge templates include a unit selector and clean weight columns that work identically in kilograms or pounds.",
  },
  {
    question: "Are there any recurring subscription fees?",
    answer:
      "Never. Every RepForge product is a one-time purchase with lifetime personal access to the files you buy.",
  },
  {
    question: "Can I buy from outside the United States?",
    answer:
      "Yes. RepForge serves customers worldwide—including the US, UK, Canada, Australia, India, and Europe—with USD pricing and international card/checkout support.",
  },
  {
    question: "What is your refund policy for digital downloads?",
    answer:
      "Because digital products are delivered immediately, refunds generally apply when a file is defective, corrupted, or not received. See our Refund Policy page for full details.",
  },
];

export interface TrackerExercise {
  id: string;
  name: string;
  muscle: string;
  sets: number;
  reps: number;
  weightKg: number;
  prevWeightKg: number;
  completed: boolean;
}

export interface TrackerSession {
  id: string;
  label: string;
  split: string;
  exercises: TrackerExercise[];
  weeklyVolumeKg: { week: string; volume: number }[];
}

export const SAMPLE_TRACKER_SESSIONS: TrackerSession[] = [
  {
    id: "push",
    label: "Push Day",
    split: "Chest · Shoulders · Triceps",
    exercises: [
      {
        id: "ex-1",
        name: "Barbell Bench Press",
        muscle: "Chest",
        sets: 4,
        reps: 6,
        weightKg: 87.5,
        prevWeightKg: 85,
        completed: true,
      },
      {
        id: "ex-2",
        name: "Incline Dumbbell Press",
        muscle: "Upper Chest",
        sets: 3,
        reps: 10,
        weightKg: 32.5,
        prevWeightKg: 30,
        completed: true,
      },
      {
        id: "ex-3",
        name: "Overhead Barbell Press",
        muscle: "Shoulders",
        sets: 3,
        reps: 8,
        weightKg: 52.5,
        prevWeightKg: 50,
        completed: false,
      },
      {
        id: "ex-4",
        name: "Cable Lateral Raise",
        muscle: "Side Delts",
        sets: 4,
        reps: 14,
        weightKg: 10,
        prevWeightKg: 10,
        completed: false,
      },
    ],
    weeklyVolumeKg: [
      { week: "W1", volume: 4210 },
      { week: "W2", volume: 4480 },
      { week: "W3", volume: 4690 },
      { week: "W4", volume: 4850 },
      { week: "W5", volume: 5120 },
      { week: "W6", volume: 5440 },
    ],
  },
  {
    id: "pull",
    label: "Pull Day",
    split: "Back · Rear Delts · Biceps",
    exercises: [
      {
        id: "ex-5",
        name: "Weighted Pull-Ups",
        muscle: "Lats",
        sets: 4,
        reps: 8,
        weightKg: 85,
        prevWeightKg: 82.5,
        completed: true,
      },
      {
        id: "ex-6",
        name: "Chest-Supported Row",
        muscle: "Mid Back",
        sets: 3,
        reps: 10,
        weightKg: 70,
        prevWeightKg: 67.5,
        completed: true,
      },
      {
        id: "ex-7",
        name: "Face Pulls",
        muscle: "Rear Delts",
        sets: 3,
        reps: 15,
        weightKg: 22.5,
        prevWeightKg: 20,
        completed: false,
      },
      {
        id: "ex-8",
        name: "EZ-Bar Curl",
        muscle: "Biceps",
        sets: 3,
        reps: 12,
        weightKg: 35,
        prevWeightKg: 32.5,
        completed: false,
      },
    ],
    weeklyVolumeKg: [
      { week: "W1", volume: 4650 },
      { week: "W2", volume: 4920 },
      { week: "W3", volume: 5110 },
      { week: "W4", volume: 5390 },
      { week: "W5", volume: 5610 },
      { week: "W6", volume: 5940 },
    ],
  },
  {
    id: "legs",
    label: "Lower Day",
    split: "Quads · Hamstrings · Calves",
    exercises: [
      {
        id: "ex-9",
        name: "Back Squat",
        muscle: "Quads",
        sets: 4,
        reps: 5,
        weightKg: 125,
        prevWeightKg: 120,
        completed: true,
      },
      {
        id: "ex-10",
        name: "Romanian Deadlift",
        muscle: "Hamstrings",
        sets: 3,
        reps: 8,
        weightKg: 110,
        prevWeightKg: 105,
        completed: true,
      },
      {
        id: "ex-11",
        name: "Walking Lunges",
        muscle: "Glutes",
        sets: 3,
        reps: 12,
        weightKg: 40,
        prevWeightKg: 36,
        completed: false,
      },
      {
        id: "ex-12",
        name: "Standing Calf Raise",
        muscle: "Calves",
        sets: 4,
        reps: 15,
        weightKg: 65,
        prevWeightKg: 60,
        completed: false,
      },
    ],
    weeklyVolumeKg: [
      { week: "W1", volume: 5890 },
      { week: "W2", volume: 6180 },
      { week: "W3", volume: 6420 },
      { week: "W4", volume: 6710 },
      { week: "W5", volume: 6990 },
      { week: "W6", volume: 7340 },
    ],
  },
];

export const ADMIN_DEMO_DATA = {
  kpis: [
    { label: "Total Revenue", value: "$4,862", delta: "+18.4% vs last 30d" },
    { label: "Total Orders", value: "312", delta: "+24 orders this week" },
    { label: "Total Customers", value: "279", delta: "38 countries active" },
    { label: "Conversion Rate", value: "3.8%", delta: "Avg order $15.58" },
  ],
  monthlyRevenue: [
    { month: "Jun", revenue: 640, orders: 42 },
    { month: "Jul", revenue: 890, orders: 58 },
    { month: "Aug", revenue: 1120, orders: 71 },
    { month: "Sep", revenue: 1380, orders: 89 },
    { month: "Oct", revenue: 1690, orders: 108 },
    { month: "Nov", revenue: 2140, orders: 136 },
  ],
  recentTransactions: [
    {
      id: "RF-9482",
      customer: "alex.morgan@example.com",
      country: "United States",
      product: "Gym Essentials Bundle",
      amount: 19,
      status: "Paid",
      downloads: 2,
      date: "2026-11-27",
    },
    {
      id: "RF-9481",
      customer: "arjun.mehta@example.in",
      country: "India",
      product: "Progress Tracker",
      amount: 12,
      status: "Paid",
      downloads: 1,
      date: "2026-11-27",
    },
    {
      id: "RF-9480",
      customer: "emma.wilson@example.co.uk",
      country: "United Kingdom",
      product: "Gym Essentials Bundle",
      amount: 17.1,
      status: "Paid (REPFORGE10)",
      downloads: 3,
      date: "2026-11-26",
    },
    {
      id: "RF-9479",
      customer: "liam.chen@example.ca",
      country: "Canada",
      product: "The Workout Log",
      amount: 9,
      status: "Paid",
      downloads: 1,
      date: "2026-11-26",
    },
  ],
};

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function formatUsd(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}
