import { MessageCircle } from "lucide-react";
import { RESTAURANT } from "@/lib/restaurant";

export const WhatsAppFloat = () => {
  const url = `https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Merhaba, rezervasyon yapmak istiyorum."
  )}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp ile iletişim"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white shadow-gold group-hover:scale-110 transition-transform duration-300">
        <MessageCircle className="h-6 w-6" />
      </span>
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-full text-xs bg-surface-elevated border border-border opacity-0 group-hover:opacity-100 transition-opacity">
        WhatsApp ile Yaz
      </span>
    </a>
  );
};
