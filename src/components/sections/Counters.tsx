import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 12, suffix: "+", label: "Yıldır Esenyurt'ta" },
  { value: 38000, suffix: "+", label: "Misafir ağırladık" },
  { value: 45, suffix: "", label: "Menü çeşidi" },
  { value: 4.9, suffix: "/5", label: "Google puanı", decimals: 1 },
];

const Counter = ({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 2200;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {decimals ? n.toFixed(decimals) : Math.floor(n).toLocaleString("tr-TR")}
      {suffix}
    </span>
  );
};

export const Counters = () => {
  return (
    <section className="section-y-sm border-y border-border/60 bg-gradient-cream relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-gold opacity-40 pointer-events-none" />
      <div className="container grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 md:gap-x-10 relative">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
            className="text-center"
          >
            <div className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-gradient-gold mb-3 leading-none">
              <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
            </div>
            <div className="text-[10px] sm:text-xs font-display tracking-[0.18em] text-muted-foreground uppercase">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
