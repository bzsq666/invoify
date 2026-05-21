import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";
import Stripe from "stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.client_reference_id && session.customer) {
        await db.subscription.upsert({
          where: { userId: session.client_reference_id },
          create: {
            userId: session.client_reference_id,
            stripeCustomerId: session.customer as string,
            status: "active",
            plan: "pro",
          },
          update: {
            stripeCustomerId: session.customer as string,
            status: "active",
            plan: "pro",
          },
        });
      }
      break;
    }
    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      await db.subscription.updateMany({
        where: { stripeCustomerId: sub.customer as string },
        data: { status: "canceled", plan: "free" },
      });
      break;
    }
  }

  return NextResponse.json({ received: true });
}
