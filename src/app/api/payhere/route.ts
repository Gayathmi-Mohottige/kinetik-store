import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

function md5(value: string): string {
  return createHash("md5").update(value).digest("hex");
}

export async function POST(request: Request) {
  const merchantId = process.env.PAYHERE_MERCHANT_ID;
  const merchantSecret = process.env.PAYHERE_MERCHANT_SECRET;

  if (!merchantId || !merchantSecret) {
    return NextResponse.json(
      { error: "PayHere is not configured on the server." },
      { status: 500 }
    );
  }

  const body = await request.json();
  const { orderId, amount, currency } = body as {
    orderId?: string;
    amount?: number;
    currency?: string;
  };

  if (!orderId || typeof amount !== "number" || !currency) {
    return NextResponse.json(
      { error: "orderId, amount, and currency are required." },
      { status: 400 }
    );
  }

  const formattedAmount = amount.toFixed(2);
  const secretHash = md5(merchantSecret).toUpperCase();
  const hash = md5(
    `${merchantId}${orderId}${formattedAmount}${currency}${secretHash}`
  ).toUpperCase();

  return NextResponse.json({ merchantId, hash });
}
