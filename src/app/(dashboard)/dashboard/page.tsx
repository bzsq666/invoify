import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Card, CardHeader, CardContent, Badge } from "@/components/ui";
import { Users, DollarSign, Activity, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const stats = [
    { label: "Total Users", value: "0", icon: Users, change: "+0%", changeType: "default" as const },
    { label: "Revenue", value: "$0", icon: DollarSign, change: "+0%", changeType: "success" as const },
    { label: "Active Now", value: "0", icon: Activity, change: "0", changeType: "default" as const },
    { label: "Growth", value: "0%", icon: TrendingUp, change: "+0%", changeType: "success" as const },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back, {session.user.name || session.user.email}!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="py-5">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <stat.icon className="h-5 w-5 text-gray-600" />
                </div>
                <Badge variant={stat.changeType}>{stat.change}</Badge>
              </div>
              <p className="mt-3 text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Recent Activity</h3>
        </CardHeader>
        <CardContent>
          <p className="text-gray-400 text-sm text-center py-8">
            Your project is ready. Start building and your activity will appear here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
