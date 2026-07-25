import type { Guide } from "./types";

export const GUIDES: Guide[] = [
  {
    id: "50-30-20",
    title: "The 50/30/20 Budgeting Rule",
    category: "Budgeting",
    summary:
      "A simple framework to split income into needs, wants, and savings without tracking every penny.",
    readTime: "4 min",
    tags: ["beginner", "budget", "framework"],
    content: [
      "The 50/30/20 rule divides after-tax income into three buckets: 50% for needs, 30% for wants, and 20% for savings and debt payoff.",
      "Needs cover housing, utilities, groceries, insurance, minimum debt payments, and essential transport. If needs exceed 50%, look for ways to reduce fixed costs before cutting savings entirely.",
      "Wants include dining out, streaming, hobbies, and upgrades. This bucket is flexible — trim it first when income dips.",
      "Savings & debt includes emergency fund contributions, retirement, extra loan payments, and investments. Automating this 20% on payday makes the habit stick.",
      "Tip: Use Tally's category budgets to mirror these buckets, then adjust percentages to fit your local cost of living.",
    ],
  },
  {
    id: "emergency-fund",
    title: "Building an Emergency Fund",
    category: "Saving",
    summary:
      "How much cash cushion you need, where to keep it, and how to build it without stalling other goals.",
    readTime: "5 min",
    tags: ["saving", "safety", "cash"],
    content: [
      "An emergency fund is money reserved for unexpected essential costs — job loss, medical bills, urgent repairs — not vacations or sales.",
      "Starter goal: $1,000. Full goal: 3–6 months of essential expenses. High-income volatility or single-income households often aim for 6–12 months.",
      "Keep it liquid and separate: a high-yield savings account works better than checking (too easy to spend) or stocks (too volatile).",
      "Build it with small automatic transfers. Round-ups, windfalls, and temporary spending freezes accelerate progress.",
      "Only tap it for true emergencies, then replenish. Pair this guide with the Emergency Fund Estimator below.",
    ],
  },
  {
    id: "snowball-avalanche",
    title: "Debt Payoff: Snowball vs Avalanche",
    category: "Debt",
    summary:
      "Two proven payoff strategies — pick based on motivation style and interest math.",
    readTime: "6 min",
    tags: ["debt", "strategy", "interest"],
    content: [
      "Debt Snowball: Pay minimums on everything, then put extra money toward the smallest balance. Wins come quickly and build momentum.",
      "Debt Avalanche: Pay minimums on everything, then attack the highest interest rate first. You usually pay less interest over time.",
      "Choose Snowball if you need quick psychological wins. Choose Avalanche if you are disciplined and want the mathematically cheapest path.",
      "Hybrid approach: knock out one tiny balance for a win, then switch to highest interest rates.",
      "Whichever you pick, stop adding new high-interest debt and automate payments so progress continues even on busy months.",
    ],
  },
  {
    id: "compound-interest",
    title: "How Compound Interest Builds Wealth",
    category: "Investing",
    summary:
      "Why starting early beats starting big — and how to estimate growth over decades.",
    readTime: "5 min",
    tags: ["investing", "compounding", "growth"],
    content: [
      "Compound interest means your returns earn returns. Over long horizons, time in the market often matters more than perfect timing.",
      "Three levers: contribution amount, rate of return, and years invested. Extending time usually has the biggest impact for beginners.",
      "Consistency beats intensity. Monthly automatic contributions reduce the urge to time markets.",
      "Protect the habit: keep high-interest debt under control and maintain an emergency fund so you do not sell investments at a loss.",
      "Use the Compound Interest Growth Calculator to visualize scenarios before you commit cash.",
    ],
  },
  {
    id: "mindful-spending",
    title: "Mindful Spending Without Restriction",
    category: "Mindset",
    summary:
      "Align money with values so budgets feel intentional instead of punitive.",
    readTime: "4 min",
    tags: ["habits", "spending", "mindset"],
    content: [
      "Mindful spending asks: does this purchase support a goal or value I care about? Not every joy purchase is waste — unexamined spending is.",
      "Try a 24-hour pause on non-essential buys over a set amount. Many impulse purchases fade overnight.",
      "Track categories for one month without judgment. Awareness alone often reduces leak spending.",
      "Design friction for vices (delete saved cards, unsubscribe) and ease for goals (automate savings transfers).",
      "Review weekly: celebrate wins, adjust budgets, and keep the system lightweight enough that you will actually use it.",
    ],
  },
  {
    id: "paycheck-plan",
    title: "Paycheck Planning in Practice",
    category: "Budgeting",
    summary:
      "A practical sequence for allocating each paycheck before lifestyle creep absorbs it.",
    readTime: "5 min",
    tags: ["paycheck", "automation", "cashflow"],
    content: [
      "On payday: 1) cover fixed bills, 2) fund savings/debt goals, 3) assign flexible spending, 4) enjoy the remainder guilt-free.",
      "If paychecks are biweekly, map bills to the paycheck they fall under so you never scramble mid-cycle.",
      "Buffer accounts help: one bill account, one spending account, one savings account. Move money the day income arrives.",
      "When income varies, budget from the lowest expected month and treat extras as bonus toward goals.",
      "Tally's recurring transactions help you see upcoming paycheck-linked bills before they hit.",
    ],
  },
];

export const GUIDE_CATEGORIES = [
  "All",
  "Budgeting",
  "Saving",
  "Debt",
  "Investing",
  "Mindset",
] as const;
