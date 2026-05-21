import { Card, CardContent } from "@/components/ui";

const posts = [
  {
    title: "How to Launch Your SaaS in 7 Days",
    excerpt: "A practical guide to shipping fast with modern tools and frameworks.",
    date: "2026-05-20",
    tag: "Guide",
  },
  {
    title: "The Modern SaaS Stack for 2026",
    excerpt: "Next.js, TypeScript, Prisma, and the tools that power today's best products.",
    date: "2026-05-15",
    tag: "Engineering",
  },
  {
    title: "From Zero to First Dollar",
    excerpt: "Lessons learned from indie hackers who built profitable products.",
    date: "2026-05-10",
    tag: "Business",
  },
];

export default function BlogPage() {
  return (
    <div className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Blog</h1>
          <p className="mt-4 text-lg text-gray-500">Tips, guides, and insights for indie developers.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {posts.map((post) => (
            <Card key={post.title} className="hover:shadow-md transition-shadow">
              <CardContent className="py-6">
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                  {post.tag}
                </span>
                <h3 className="mt-3 font-semibold text-gray-900">{post.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{post.excerpt}</p>
                <p className="mt-4 text-xs text-gray-400">{post.date}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
