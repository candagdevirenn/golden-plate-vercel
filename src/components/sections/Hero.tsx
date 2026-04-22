import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RESTAURANT } from "@/lib/restaurant";
import { STOCK } from "@/lib/stock-images";

const isOpenNow = () => {
  const now = new Date();
  const day = now.getDay(); // 0 Sun
  const hour = now.getHours();
  if (day === 0) return hour >= 9 && hour < 23;
  if (day === 5 || day === 6) return hour >= 8 || hour < 1;
  return hour >= 8 && hour < 23;
};

export const Hero = () => {
  const open = isOpenNow();

  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 pb-16 md:pt-0 md:pb-0">
      {/* Arka plan */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 14, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={STOCK.hero}
          alt="KEYF-İ ALEM cafe iç mekan"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        {/* Açık tema overlay — okunaklı ama ferah */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/40 to-transparent" />
      </motion.div>

      {/* Yumuşak ışıklar */}
      <div className="absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-primary/10 blur-[140px] animate-float" />
      <div className="absolute bottom-1/4 -right-20 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[160px] animate-float" style={{ animationDelay: "2s" }} />

      <div className="container relative z-10 py-12 md:py-32">
        <div className="max-w-3xl">
          {/* Canlı durum + rating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-2.5 mb-6 md:mb-8"
          >
            <span className="trust-pill">
              <span className="relative flex h-2 w-2">
                <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${open ? "bg-emerald-500 animate-ping" : "bg-muted-foreground"}`} />
                <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-500" : "bg-muted-foreground"}`} />
              </span>
              {open ? "Şu an açık" : "Şu an kapalı"} · 23:00'a kadar
            </span>
            <span className="trust-pill">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-foreground/80">{RESTAURANT.rating}</span>
              <span className="text-muted-foreground">· {RESTAURANT.reviewCount.toLocaleString("tr-TR")} yorum</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display text-[10px] md:text-xs tracking-[0.4em] text-primary mb-5 md:mb-6 flex items-center gap-3"
          >
            <MapPin className="h-3.5 w-3.5" />
            ESENYURT • {RESTAURANT.openedYear} YILINDAN BERİ
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="font-serif text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[7.5rem] font-light leading-[0.95] mb-5 md:mb-7 text-foreground"
          >
            Mahallenin <br className="hidden sm:block" />
            <span className="italic text-gradient-gold font-normal">en sıcak</span> köşesi.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-8 md:mb-10 font-serif"
          >
            12 yıldır Esenyurt'tayız. Sabah kahvenizi içtiğiniz, ders çalıştığınız,
            arkadaşınızla saatlerce oturduğunuz o tanıdık masa burada.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <Button asChild variant="gold" size="xl" className="w-full sm:w-auto">
              <Link to="/rezervasyon">
                Masa Ayır <ArrowRight className="ml-1" />
              </Link>
            </Button>
            <Button asChild variant="ghostGold" size="xl" className="w-full sm:w-auto">
              <Link to="/menu">Menüye Bak</Link>
            </Button>
          </motion.div>

          {/* Hızlı bilgi şeritleri */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-10 md:mt-14 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Hafta içi 08:00 — 23:00</div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Mehterçeşme Mah., Esenyurt</div>
          </motion.div>
        </div>
      </div>

      {/* Alt fade */}
      <div className="absolute -bottom-px inset-x-0 h-24 md:h-32 bg-gradient-to-t from-background to-transparent z-10" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
      >
        <div className="text-[10px] tracking-[0.3em] text-primary font-display">KEŞFET</div>
        <motion.div
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-12 w-px bg-gradient-to-b from-primary to-transparent origin-top"
        />
      </motion.div>
    </section>
  );
};
