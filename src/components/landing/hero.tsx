"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import { ArrowRight, CheckCircle, FileText } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-indigo-50/30 to-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMTIxMjEiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-full px-4 py-1.5 text-sm text-indigo-700 mb-6">
            <CheckCircle className="h-4 w-4" />
            Free invoice generator
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-tight">
            Beautiful invoices in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              seconds
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-500 leading-relaxed max-w-xl mx-auto">
            Create professional invoices, track payments, and get paid faster. Free for up to 3 invoices per month — no credit card required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700">
                Start Free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/#features">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                See Features
              </Button>
            </Link>
          </div>
          <div className="mt-6 flex justify-center">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 px-4 py-3 flex items-center gap-3 text-sm">
              <FileText className="h-4 w-4 text-indigo-500" />
              <span className="text-gray-500">Sample invoice</span>
              <span className="text-gray-300">|</span>
              <span className="font-medium text-gray-900">INV-202605-0001</span>
              <span className="text-gray-300">|</span>
              <span className="font-bold text-indigo-600">$1,250.00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
