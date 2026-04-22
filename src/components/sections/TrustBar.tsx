import { Star, Award, Heart, MapPin, Coffee, Users } from "lucide-react";

const ITEMS = [
  { icon: Star, text: "Google'da 4.9 puan" },
  { icon: Users, text: "1.200+ misafir yorumu" },
  { icon: Award, text: "Esenyurt'un en sevilenleri" },
  { icon: Coffee, text: "Her sabah taze çekirdek" },
  { icon: Heart, text: "12 yıllık mahalle cafesi" },
  { icon: MapPin, text: "Mehterçeşme'de tek nokta" },
];

export const TrustBar = () => {
  // Marquee için iki kez basıyoruz
  const list = [...ITEMS, ...ITEMS];
  return (
    <section className="relative py-5 md:py-6 border-y border-border/70 bg-surface/70 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {list.map((it, i) => (
          <div key={i} className="flex items-center gap-2.5 px-6 md:px-8 text-sm text-muted-foreground">
            <it.icon className="h-4 w-4 text-primary flex-shrink-0" />
            <span>{it.text}</span>
            <span className="ml-6 md:ml-8 h-1 w-1 rounded-full bg-primary/40" />
          </div>
        ))}
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent" />
    </section>
  );
};
