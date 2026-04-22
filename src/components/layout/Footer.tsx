import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, Clock } from "lucide-react";
import { RESTAURANT } from "@/lib/restaurant";
import logo from "@/assets/logo-keyfi-alem.png";

export const Footer = () => {
  return (
    <footer className="relative mt-20 md:mt-24 border-t border-border/70 bg-surface/60">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="container py-12 md:py-16 grid gap-10 md:gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex items-center gap-3 mb-5">
            <img
              src={logo}
              alt="KEYF-İ ALEM logosu"
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 object-contain drop-shadow-[0_2px_6px_hsl(var(--primary)/0.35)]"
            />
            <div>
              <div className="font-display tracking-[0.2em] text-primary text-sm">KEYF-İ ALEM</div>
              <div className="font-serif italic text-xs text-muted-foreground">{RESTAURANT.tagline}</div>
            </div>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            2013'ten beri Esenyurt Mehterçeşme'de aynı yerdeyiz. İyi kahve, sıcak ortam,
            tanıdık yüzler.
          </p>
          <div className="flex gap-3 mt-6">
            {[
              { Icon: Instagram, href: RESTAURANT.social.instagram, label: "Instagram" },
              { Icon: Facebook, href: RESTAURANT.social.facebook, label: "Facebook" },
              { Icon: Twitter, href: RESTAURANT.social.twitter, label: "Twitter" },
            ].map(({ Icon, href, label }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-elevated border border-border hover:border-primary hover:text-primary text-muted-foreground transition-all hover:scale-110"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-[0.2em] text-primary mb-5">KEŞFET</h4>
          <ul className="space-y-3 text-sm">
            {[
              { to: "/hakkimizda", label: "Hakkımızda" },
              { to: "/menu", label: "Menümüz" },
              { to: "/galeri", label: "Galeri" },
              { to: "/rezervasyon", label: "Rezervasyon" },
              { to: "/yorumlar", label: "Müşteri Yorumları" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground hover:text-primary transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-[0.2em] text-primary mb-5">İLETİŞİM</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <span>{RESTAURANT.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-primary flex-shrink-0" />
              <a href={`tel:${RESTAURANT.phone}`} className="hover:text-primary">
                {RESTAURANT.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary flex-shrink-0" />
              <a href={`mailto:${RESTAURANT.email}`} className="hover:text-primary break-all">
                {RESTAURANT.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-[0.2em] text-primary mb-5 flex items-center gap-2">
            <Clock className="h-4 w-4" /> ÇALIŞMA SAATLERİ
          </h4>
          <ul className="space-y-2.5 text-sm">
            {RESTAURANT.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-3 border-b border-border/50 pb-2">
                <span className="text-muted-foreground">{h.day}</span>
                <span className="text-foreground/90 font-medium">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/50">
        <div className="container py-5 md:py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} KEYF-İ ALEM Cafe & Restoran · Tüm hakları saklıdır.</p>
          <p className="font-serif italic">"Mahallenin sıcak köşesi, 12 yıldır Esenyurt'ta."</p>
        </div>
      </div>
    </footer>
  );
};
