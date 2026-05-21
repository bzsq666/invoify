import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateInvoiceNo, calcTotals } from "@/lib/invoice-utils";

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const invoices = await db.invoice.findMany({
    where: { userId: session.user.id },
    include: { client: true, items: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(invoices);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { clientId, items, taxRate, currency, notes, dueDate } = await req.json();

  if (!clientId || !items?.length) {
    return NextResponse.json({ error: "Client and items are required" }, { status: 400 });
  }

  const { subtotal, taxAmount, total } = calcTotals(items, taxRate || 0);

  const invoice = await db.invoice.create({
    data: {
      userId: session.user.id,
      clientId,
      invoiceNo: generateInvoiceNo(),
      currency: currency || "USD",
      taxRate: taxRate || 0,
      notes,
      dueDate: dueDate ? new Date(dueDate) : null,
      subtotal,
      taxAmount,
      total,
      items: {
        create: items.map((item: { description: string; quantity: number; unitPrice: number }) => ({
          description: item.description,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          amount: item.quantity * item.unitPrice,
        })),
      },
    },
    include: { client: true, items: true },
  });

  return NextResponse.json(invoice, { status: 201 });
}
