import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ReviewCard } from "@/components/cards/ReviewCard";
import { REVIEWS } from "@/lib/menu-data";
import { RESTAURANT } from "@/lib/restaurant";

const Reviews = () => {
  return (
    <>
      <PageHero
        eyebrow="MİSAFİRLERİMİZ"
        title="Yorumlar"
        description="Mekanımıza uğrayanların kendi cümleleri."
      />

      <section className="section-y-sm">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center card-pad-lg rounded-3xl border border-primary/30 bg-surface-elevated shadow-card"
          >
            <div className="font-serif text-6xl md:text-8xl text-gradient-gold leading-none">
              {RESTAURANT.rating}
            </div>
            <div className="flex justify-center gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${i < Math.floor(RESTAURANT.rating) ? "fill-primary text-primary" : "text-primary/30"}`}
                />
              ))}
            </div>
            <div className="mt-4 text-sm text-muted-foreground">
              {RESTAURANT.reviewCount.toLocaleString("tr-TR")}+ doğrulanmış değerlendirme
            </div>
            <div className="mt-3 text-xs font-display tracking-[0.2em] text-primary">
              GOOGLE · TRIPADVISOR · ZOMATO
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-y">
        <div className="container">
          <div className="grid grid-gap md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              >
                <ReviewCard {...r} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Reviews;
