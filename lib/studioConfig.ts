/**
 * Centralized AUTOHAUS STUDIO configuration.
 *
 * PLACEHOLDER VALUES:
 * Replace these placeholder contact details and social links with your
 * verified business information before deploying to production.
 */
export const STUDIO_CONFIG = {
  brandName: "AUTOHAUS STUDIO",
  addressLine: "[Studio Street Address, City, State]",
  phoneDisplay: "+1 (555) 019-2834",
  phoneHref: "tel:+15550192834",
  /**
   * International format without "+" or spaces (e.g., "14155550123").
   */
  whatsappNumber: "15550192834",
  email: "concierge@autohaus-studio.example",
  hours: "Mon – Sat · 09:00 – 18:00",
  instagramUrl: "https://instagram.com/",
} as const;

export function buildStudioWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
