import type { WhatsAppInfo } from "@/lib/landing-config";

export function buildWhatsappUrl(whatsapp: WhatsAppInfo) {
  const message = encodeURIComponent(whatsapp.message);
  return `https://wa.me/${whatsapp.number}?text=${message}`;
}

