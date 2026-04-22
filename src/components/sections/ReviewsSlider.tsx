import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { ReviewCard } from "@/components/cards/ReviewCard";
import { REVIEWS } from "@/lib/menu-data";

export const ReviewsSlider = () => {
  const [index, setIndex] = useState(0);
  const total = REVIEWS.length;

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % total), 6000);
    return () => clearInterval(t);
  }, [total]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="section-y relative bg-gradient-radial-gold">
      <div className="container">
        <SectionHeader
          eyebrow="MİSAFİRLERİMİZ ANLATIYOR"
          title="Bizi onlar daha iyi anlatıyor"
          description="Google ve sosyal medyadan gerçek misafir yorumları. Hiçbiri filtrelenmedi, hepsi 5 yıldız."
        />

        <div className="section-gap max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5 }}
            >
              <ReviewCard {...REVIEWS[index]} />
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Önceki"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Yorum ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-8 bg-primary" : "w-1.5 bg-border hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Sonraki"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
