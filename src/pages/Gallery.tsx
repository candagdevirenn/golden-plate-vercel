import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { STOCK } from "@/lib/stock-images";

const IMAGES = STOCK.gallery.map((src, i) => ({
  src,
  alt: [
    "Latte art",
    "Cafe iç mekan",
    "Türk kahvesi",
    "Cafe masa düzeni",
    "Brunch tabağı",
    "Cafe dış cephe",
    "Espresso anı",
    "Ev yapımı cheesecake",
    "Latte üstten",
    "Sıcak köşe",
    "Aydınlık iç mekan",
    "Türk kahvaltısı",
  ][i] || "Cafe karesi",
  h: i % 3 === 0 ? "tall" : "short",
}));

const Gallery = () => {
  const [open, setOpen] = useState<number | null>(null);

  const close = () => setOpen(null);
  const next = () => setOpen((i) => (i === null ? null : (i + 1) % IMAGES.length));
  const prev = () => setOpen((i) => (i === null ? null : (i - 1 + IMAGES.length) % IMAGES.length));

  return (
    <>
      <PageHero
        eyebrow="ATMOSFER"
        title="Galeri"
        description="Mekanımızdan, kahvelerimizden, sıradan ama keyifli anlardan kareler."
      />

      <section className="section-y">
        <div className="container">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 [&>*]:mb-6 md:[&>*]:mb-8">
            {IMAGES.map((img, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: (i % 6) * 0.06 }}
                onClick={() => setOpen(i)}
                className="group relative w-full break-inside-avoid overflow-hidden rounded-2xl border border-border/60 bg-surface block"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    img.h === "tall" ? "h-[420px] md:h-[520px]" : "h-[280px] md:h-[340px]"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-5 left-5 right-5 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="text-xs font-display tracking-[0.2em] text-primary mb-1.5">KEYF-İ ALEM</div>
                  <div className="font-serif text-xl text-foreground">{img.alt}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
            onClick={close}
          >
            <button
              onClick={(e) => { e.stopPropagation(); close(); }}
              className="absolute top-6 right-6 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface hover:border-primary hover:text-primary z-10"
              aria-label="Kapat"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface hover:border-primary hover:text-primary z-10"
              aria-label="Önceki"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface hover:border-primary hover:text-primary z-10"
              aria-label="Sonraki"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.img
              key={open}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={IMAGES[open].src}
              alt={IMAGES[open].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-elegant object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
