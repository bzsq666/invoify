import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const clients = await db.client.findMany({
    where: { userId: session.user.id },
    orderBy: { name: "asc" },
  });
  return NextResponse.json(clients);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, email, company, address, phone } = await req.json();
  if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

  const client = await db.client.create({
    data: { userId: session.user.id, name, email, company, address, phone },
  });

  return NextResponse.json(client, { status: 201 });
}
