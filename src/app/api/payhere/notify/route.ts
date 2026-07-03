import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

function md5(value: string): string {
  return createHash("md5").update(value).digest("hex");
}

// PayHere calls this server-to-server after a payment attempt. It only
// reaches a deployed public URL — PayHere cannot reach localhost.
export async function POST(request: Request) {
  const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;
  if (!merchantSecret) {
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  const form = await request.formData();
  const merchantId = String(form.get("merchant_id") ?? "");
  const orderId = String(form.get("order_id") ?? "");
  const amount = String(form.get("payhere_amount") ?? "");
  const currency = String(form.get("payhere_currency") ?? "");
  const statusCode = String(form.get("status_code") ?? "");
  const receivedSig = String(form.get("md5sig") ?? "").toUpperCase();

  const secretHash = md5(merchantSecret).toUpperCase();
  const localSig = md5(
    `${merchantId}${orderId}${amount}${currency}${statusCode}${secretHash}`
  ).toUpperCase();

  if (localSig !== receivedSig) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (statusCode === "2") {
    // Payment success.
    // TODO(Stage 3): mark the matching Supabase `orders` row as paid using orderId.
  } else {
    // TODO(Stage 3): mark the matching Supabase `orders` row as failed/cancelled.
  }

  return NextResponse.json({ received: true });
}
