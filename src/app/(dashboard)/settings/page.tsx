import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Card, CardHeader, CardContent } from "@/components/ui";

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your account settings.</p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Profile</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-gray-700">Name</p>
            <p className="text-sm text-gray-500 mt-1">{session.user.name || "Not set"}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700">Email</p>
            <p className="text-sm text-gray-500 mt-1">{session.user.email}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
