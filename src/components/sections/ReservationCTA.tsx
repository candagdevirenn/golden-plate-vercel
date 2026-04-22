import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RESTAURANT } from "@/lib/restaurant";

export const ReservationCTA = () => {
  return (
    <section className="section-y-lg relative overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden border border-primary/30 bg-gradient-cream card-pad-lg lg:p-20 text-center shadow-elegant grain"
        >
          <div className="absolute inset-0 bg-gradient-radial-gold opacity-50" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="relative">
            <div className="inline-flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-gradient-gold text-primary-foreground mb-6 md:mb-8 shadow-gold">
              <Calendar className="h-6 w-6 md:h-7 md:w-7" />
            </div>
            <div className="gold-divider font-display text-[10px] md:text-xs mb-6">
              <span>HAFTA SONLARI ERKEN DOLUYOR</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] mb-6 md:mb-8 max-w-3xl mx-auto">
              Köşe masa <span className="italic text-gradient-gold">sizin için</span> hazır olsun.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-10 md:mb-12 leading-relaxed">
              30 saniyede rezervasyon, 5 dakikada onay araması.
              Geliyorsanız haber verin, sandalyenizi kimseye vermeyelim.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <Button asChild variant="gold" size="xl">
                <Link to="/rezervasyon">
                  Masa Ayır <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="ghostGold" size="xl">
                <a href={`tel:${RESTAURANT.phone}`}>
                  <Phone /> {RESTAURANT.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
