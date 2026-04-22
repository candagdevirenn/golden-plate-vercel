import { motion } from "framer-motion";
import type { MenuItem } from "@/lib/menu-data";

type Props = { item: MenuItem; index?: number };

export const MenuCard = ({ item }: Props) => {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-surface-elevated border border-border/70 shadow-soft hover:shadow-card hover:border-primary/40 transition-all card-pad">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="text-[10px] tracking-[0.25em] font-display text-primary/80">
          {item.category.toUpperCase()}
        </div>
        {item.badge && (
          <span className="px-2.5 py-1 rounded-full text-[10px] tracking-wider font-display bg-gradient-gold text-primary-foreground shadow-soft">
            {item.badge}
          </span>
        )}
      </div>

      <h3 className="font-serif text-2xl md:text-[26px] font-medium leading-tight group-hover:text-primary transition-colors mb-4 text-foreground">
        {item.title}
      </h3>

      <div className="h-px w-10 bg-gradient-to-r from-primary/70 to-transparent mb-5 group-hover:w-20 transition-all duration-500" />

      <p className="text-sm text-muted-foreground leading-relaxed">
        {item.description}
      </p>
    </article>
  );
};

export const MenuCardMotion = (props: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <MenuCard {...props} />
  </motion.div>
);
