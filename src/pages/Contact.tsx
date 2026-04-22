import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Mail, Clock, Navigation } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { RESTAURANT } from "@/lib/restaurant";

const Contact = () => {
  const waUrl = `https://wa.me/${RESTAURANT.whatsapp.replace(/\D/g, "")}`;

  return (
    <>
      <PageHero
        eyebrow="İLETİŞİM"
        title="Bize Ulaşın"
        description="Rezervasyon, sorular ve özel istekler için her an buradayız."
      />

      <section className="section-y">
        <div className="container">
          <div className="grid grid-gap lg:grid-cols-5">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-5 md:space-y-6"
            >
              <a
                href={`tel:${RESTAURANT.phone}`}
                className="block group p-7 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all hover-lift"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-gold text-primary-foreground">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-display tracking-[0.2em] text-muted-foreground mb-1.5">TELEFON</div>
                    <div className="font-serif text-xl text-foreground group-hover:text-primary transition-colors">
                      {RESTAURANT.phoneDisplay}
                    </div>
                  </div>
                </div>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="block group p-7 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all hover-lift"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-green-400 to-green-600 text-white">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-display tracking-[0.2em] text-muted-foreground mb-1.5">WHATSAPP</div>
                    <div className="font-serif text-xl text-foreground group-hover:text-primary transition-colors">
                      Hemen yazın
                    </div>
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${RESTAURANT.email}`}
                className="block group p-7 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all hover-lift"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-gold text-primary-foreground">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-display tracking-[0.2em] text-muted-foreground mb-1.5">E-POSTA</div>
                    <div className="font-serif text-lg text-foreground group-hover:text-primary transition-colors break-all">
                      {RESTAURANT.email}
                    </div>
                  </div>
                </div>
              </a>

              <div className="p-7 rounded-2xl bg-surface border border-border">
                <div className="flex items-center gap-3 text-primary mb-5">
                  <Clock className="h-5 w-5" />
                  <h3 className="font-display tracking-[0.2em] text-xs">ÇALIŞMA SAATLERİ</h3>
                </div>
                <ul className="space-y-3">
                  {RESTAURANT.hours.map((h) => (
                    <li key={h.day} className="flex justify-between text-sm border-b border-border/40 pb-2.5 last:border-0">
                      <span className="text-muted-foreground">{h.day}</span>
                      <span className="text-foreground/90 font-medium">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Map + address */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3 space-y-5 md:space-y-6"
            >
              <div className="rounded-2xl overflow-hidden border border-border shadow-elegant aspect-[4/3] lg:aspect-auto lg:h-[540px] relative bg-surface">
                <iframe
                  title="KEYF-İ ALEM Konum"
                  src={RESTAURANT.mapEmbed}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ border: 0 }}
                />
              </div>

              <div className="p-7 rounded-2xl bg-surface border border-border">
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-gold text-primary-foreground">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-display tracking-[0.2em] text-muted-foreground mb-1.5">ADRES</div>
                    <div className="text-foreground/90 leading-relaxed mb-5">{RESTAURANT.address}</div>
                    <Button asChild variant="ghostGold" size="sm">
                      <a href={RESTAURANT.mapLink} target="_blank" rel="noreferrer">
                        <Navigation className="h-4 w-4" /> Yol Tarifi Al
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
