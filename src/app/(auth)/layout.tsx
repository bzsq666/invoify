import Link from "next/link";
import { Rocket } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600 mb-8">
        <Rocket className="h-6 w-6" />
        LaunchFast
      </Link>
      {children}
    </div>
  );
}
