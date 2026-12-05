import { whatsapp, whatsappIcon, whatsappLink } from "@/lib/content";

/** সব পেজে নিচের ডান কোণে ভেসে থাকা WhatsApp বোতাম */
export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      aria-label={`WhatsApp-এ মেসেজ করুন: ${whatsapp.display}`}
      title={`WhatsApp: ${whatsapp.display}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={whatsappIcon} fill="currentColor" />
      </svg>
    </a>
  );
}
