import { Shield, Zap, CreditCard, Palette, Globe, Sparkles } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Authentication Ready",
    description: "Google, GitHub, and email/password auth via NextAuth v5. Session management, protected routes, and role-based access built-in.",
  },
  {
    icon: CreditCard,
    title: "Stripe Payments",
    description: "Pre-configured Stripe integration with webhook handling, subscription management, and pricing plans. Start earning revenue instantly.",
  },
  {
    icon: Palette,
    title: "Beautiful UI",
    description: "Polished landing page, admin dashboard, and reusable components built with Tailwind CSS. Dark mode supported out of the box.",
  },
  {
    icon: Zap,
    title: "Production Ready",
    description: "TypeScript, ESLint, Prisma ORM, and best practices baked in. Deploy to Vercel with one click. Docker setup included.",
  },
  {
    icon: Globe,
    title: "SEO Optimized",
    description: "Meta tags, Open Graph, sitemap, and semantic HTML. Your landing page is ready to rank on Google from day one.",
  },
  {
    icon: Sparkles,
    title: "Modern Stack",
    description: "Next.js 15 App Router, React 19, Tailwind CSS v4, Prisma + SQLite, and more. Always up to date with the latest technologies.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Everything you need to launch
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Stop configuring boilerplate. Start building your product with a complete, production-ready foundation.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="group relative p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
