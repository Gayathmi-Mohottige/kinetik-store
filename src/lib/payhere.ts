export type PayherePayment = {
  sandbox: boolean;
  merchant_id: string;
  // PayHere's own server expects these keys to always be present in the
  // request (even the official JS SDK sample sets them, just to `undefined`) —
  // omitting them entirely causes a 500 from their checkoutJ endpoint.
  return_url: string;
  cancel_url: string;
  notify_url: string;
  order_id: string;
  items: string;
  amount: string;
  currency: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  hash: string;
};

type PayhereGlobal = {
  startPayment: (payment: PayherePayment) => void;
  onCompleted?: (orderId: string) => void;
  onDismissed?: () => void;
  onError?: (error: string) => void;
};

declare global {
  interface Window {
    payhere?: PayhereGlobal;
  }
}

const SCRIPT_SRC = "https://www.payhere.lk/lib/payhere.js";

export function loadPayhereScript(): Promise<PayhereGlobal> {
  return new Promise((resolve, reject) => {
    if (window.payhere) {
      resolve(window.payhere);
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_SRC}"]`
    );

    function onReady() {
      if (window.payhere) resolve(window.payhere);
      else reject(new Error("PayHere script loaded but window.payhere is missing."));
    }

    if (existing) {
      existing.addEventListener("load", onReady, { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Failed to load PayHere script.")),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.addEventListener("load", onReady, { once: true });
    script.addEventListener(
      "error",
      () => reject(new Error("Failed to load PayHere script.")),
      { once: true }
    );
    document.body.appendChild(script);
  });
}

export function generateOrderId(): string {
  const time = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `KTK-${time}-${rand}`;
}
