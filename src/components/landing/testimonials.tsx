const testimonials = [
  {
    quote: "LaunchFast saved us weeks of boilerplate work. We went from idea to paying customers in under 2 weeks.",
    author: "Sarah Chen",
    role: "Founder, DataViz Pro",
  },
  {
    quote: "The clean code and best practices are exactly what I needed. Deployed to production on day one.",
    author: "Marcus Rodriguez",
    role: "Indie Developer",
  },
  {
    quote: "Best SaaS starter kit I've used. The Stripe integration alone saved me days of debugging.",
    author: "Emily Watson",
    role: "CTO, TaskFlow",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Loved by builders</h2>
          <p className="mt-4 text-lg text-gray-500">Join hundreds of developers shipping faster with LaunchFast.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div key={t.author} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <p className="text-gray-600 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-4">
                <p className="font-semibold text-sm text-gray-900">{t.author}</p>
                <p className="text-xs text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
