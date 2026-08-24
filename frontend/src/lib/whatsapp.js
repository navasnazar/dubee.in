export const WHATSAPP_PHONE = "916235607701"

export function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
}
