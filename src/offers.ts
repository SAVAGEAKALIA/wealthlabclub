import {
  chartMiniLesson,
  cryptoMiniLesson,
  futuresMiniLesson,
  optionsMiniLesson,
  type MiniLesson,
} from "./miniLessons";

export const TELEGRAM_BOT_URL = "https://t.me/WealthLabClub_bot";
export const TELEGRAM_ADMIN_URL: string | undefined = import.meta.env.VITE_TELEGRAM_ADMIN_URL?.trim();

export const COURSE_COMPARISON_PATH = "/#courses";
export const TRIFECTA_PATH = "/bundles/trifecta";
export const TRIFECTA_TITLE_LINES = ["Trifecta", "Course Bundle"] as const;
export const TRIFECTA_NAME = TRIFECTA_TITLE_LINES.join(" ");
export const TRIFECTA_DISCOUNT = "75% off";

export const TRIFECTA_PRICES = {
  NGN: { regular: "₦130,000", current: "₦32,500" },
  USD: { regular: "$796", current: "$199" },
} as const;

export const STANDALONE_PRICES = { NGN: "₦105,000", USD: "$149" } as const;

export const CHART_IMAGE =
  "https://imagedelivery.net/FIZL8110j4px64kO6qJxWA/d4843f11-4b72-48c7-9c4d-d0e707daff00/public";

interface CourseModule {
  title: string;
  lessons: readonly string[];
}

interface CourseTopic {
  title: string;
  description: string;
}

export interface Course {
  name: string;
  path: string;
  audienceLabel: string;
  audience: string;
  description: string;
  image: string;
  miniLesson: MiniLesson;
  curriculum: readonly (CourseModule | CourseTopic)[];
}

export const CORE_COURSES: readonly Course[] = [
  {
    name: "Intro to Crypto",
    path: "/courses/intro-to-crypto",
    miniLesson: cryptoMiniLesson,
    audienceLabel: "For complete beginners",
    audience: "Start here if you’re new to crypto and want to understand how it works.",
    description: "Understand how crypto works, choose a wallet and spot common scams.",
    image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=1200&q=82",
    curriculum: [
      {
        title: "The absolute basics",
        lessons: ["A short history of money", "What Bitcoin is and why it matters", "How a blockchain works"],
      },
      {
        title: "Getting set up",
        lessons: ["How to buy your first crypto", "Exchanges and wallets", "How to secure your assets"],
      },
      {
        title: "Navigating the market",
        lessons: ["How to read a basic crypto chart", "What altcoins are", "How to spot common scams"],
      },
    ],
  },
  {
    name: "Mastering Technical Analysis",
    path: "/courses/technical-analysis",
    miniLesson: chartMiniLesson,
    audienceLabel: "For learners ready to read charts",
    audience: "For learners who know the basics of crypto and want to make sense of price charts.",
    description: "Read candlesticks, identify trends and use support and resistance to plan a trade.",
    image: CHART_IMAGE,
    curriculum: [
      {
        title: "Read price charts",
        description: "Learn how to read candlesticks and recognise trends and ranges.",
      },
      {
        title: "Find the levels that matter",
        description: "Use support and resistance to understand where price has reacted before.",
      },
      {
        title: "Recognise chart patterns",
        description: "Practice finding common patterns and deciding what would invalidate your reading of a chart.",
      },
    ],
  },
  {
    name: "Futures Course",
    path: "/courses/futures-course",
    miniLesson: futuresMiniLesson,
    audienceLabel: "For learners familiar with spot markets",
    audience: "A good fit if you know how spot trades work and want to understand futures contracts.",
    description: "Learn how futures orders, leverage and position risk work.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=82",
    curriculum: [
      {
        title: "Futures fundamentals",
        lessons: ["How spot and futures trades differ", "Long and short positions", "How leverage works"],
      },
      {
        title: "Placing a futures order",
        lessons: ["Navigating the futures interface", "Market, limit and stop-loss orders", "Fees and funding rates"],
      },
      {
        title: "Risk management and strategy",
        lessons: ["Position sizing and the 1% rule", "Setting take-profit orders", "Reading support and resistance"],
      },
    ],
  },
];

export const OPTIONS_COURSE: Course = {
  name: "Options Course",
  path: "/courses/options-course",
  miniLesson: optionsMiniLesson,
  audienceLabel: "For learners with basic market knowledge",
  audience: "A good fit if you understand basic market terms and want to learn how options work.",
  description: "Understand calls and puts, choose a strike and expiry, and learn how options can hedge risk.",
  image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=82",
  curriculum: [
    {
      title: "Options basics",
      lessons: ["What an options contract is", "Calls and puts", "Delta and theta"],
    },
    {
      title: "Buying options",
      lessons: ["How to buy a call", "How to buy a put", "Choosing a strike and expiry"],
    },
    {
      title: "Selling options",
      lessons: ["How selling premium works", "Covered calls", "Cash-secured puts"],
    },
  ],
};

export const STANDALONE_COURSES = [...CORE_COURSES, OPTIONS_COURSE];

export const REFUND_INSTRUCTIONS =
  "Message the course admin on Telegram within 5 days of purchase to request a full refund.";
