interface PricingPlan {
  name: string;
  price: number;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export const PLANS: PricingPlan[] = [
  {
    name: "Free",
    price: 0,
    description: "For hobbyists trying things out.",
    features: [
      "Up to 3 projects",
      "Basic analytics",
      "Community support",
      "1 GB storage",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: 29,
    description: "For professionals building products.",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "50 GB storage",
      "Custom domains",
      "Team collaboration",
    ],
    cta: "Start Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: 99,
    description: "For large teams and organizations.",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Dedicated support",
      "SLA guarantee",
      "SSO / SAML",
      "Custom contracts",
    ],
    cta: "Contact Sales",
  },
];

export const STARTER_KIT_FEATURES = [
  "Next.js 15 App Router",
  "TypeScript",
  "Tailwind CSS v4",
  "Prisma ORM + SQLite",
  "NextAuth v5 (Google, GitHub, Email)",
  "Stripe Payments",
  "Resend Email",
  "Admin Dashboard",
  "Landing Page",
  "Dark Mode",
  "Responsive Design",
  "SEO Optimized",
  "Docker Ready",
  "MIT License",
];
