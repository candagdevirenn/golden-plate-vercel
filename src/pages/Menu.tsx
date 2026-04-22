import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHero } from "@/components/sections/PageHero";
import { MenuCard } from "@/components/cards/MenuCard";
import { MENU, MENU_CATEGORIES, type MenuCategory } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

type Filter = "Tümü" | MenuCategory;
const FILTERS: Filter[] = ["Tümü", ...MENU_CATEGORIES];

const Menu = () => {
  const [filter, setFilter] = useState<Filter>("Tümü");
  const items = filter === "Tümü" ? MENU : MENU.filter((m) => m.category === filter);

  return (
    <>
      <PageHero
        eyebrow="MENÜMÜZ"
        title="Ne içsek?"
        description="Kahveler, soğuklar, kahvaltı ve tatlılar. Sade bir cafe menüsü."
      />

      <section className="section-y">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-2.5 md:gap-3 header-stack-sm">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative px-5 md:px-6 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 border",
                  filter === f
                    ? "bg-gradient-gold text-primary-foreground border-primary shadow-gold"
                    : "border-border bg-surface-elevated text-muted-foreground hover:border-primary/50 hover:text-primary"
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="grid grid-gap sm:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.04 }}
                >
                  <MenuCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {items.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              Bu kategoride şimdilik bir şey yok.
            </div>
          )}

          <div className="mt-16 md:mt-20 text-center text-xs text-muted-foreground font-display tracking-[0.2em]">
            FİYATLAR İÇİN MEKANIMIZDAKİ MENÜYE BAKABİLİRSİNİZ
          </div>
        </div>
      </section>
    </>
  );
};

export default Menu;
