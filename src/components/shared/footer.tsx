import Link from "next/link";
import { FileText } from "lucide-react";

const footerLinks = {
  Product: [
    { href: "/#features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
  ],
  Company: [
    { href: "/blog", label: "About" },
    { href: "/blog", label: "Contact" },
    { href: "/blog", label: "Twitter" },
  ],
  Legal: [
    { href: "/blog", label: "Privacy Policy" },
    { href: "/blog", label: "Terms of Service" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg text-indigo-600 mb-3">
              <FileText className="h-5 w-5" />
              Invoify
            </Link>
            <p className="text-sm text-gray-500">
              Smart invoicing for freelancers and small businesses.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm text-gray-900 mb-3">{title}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-gray-200 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} LaunchFast. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
