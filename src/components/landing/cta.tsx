import Link from "next/link";
import { Button } from "@/components/ui";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-r from-blue-600 to-indigo-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Ready to ship faster?
        </h2>
        <p className="mt-4 text-lg text-blue-100 max-w-xl mx-auto">
          Get the complete SaaS starter kit and launch your next product in days, not months.
        </p>
        <div className="mt-8">
          <Link href="/register">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-50">
              Get Started Free <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
