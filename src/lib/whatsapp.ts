// TODO: replace with the real KINETIK support WhatsApp number (international format, no +/spaces).
export const WHATSAPP_NUMBER = "94770000000";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
