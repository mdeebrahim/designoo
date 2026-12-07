export const SITE_CONFIG = {
  // Use international format without '+' or spaces, e.g. "971501234567"
  whatsappNumber: "971500000000",
  contactEmail: "hello@designoo.xyz",
  brandDomain: "designoo.xyz",
};

export function buildWhatsAppUrl(text: string): string {
  const num = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}
