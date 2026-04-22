import { Star, Quote, BadgeCheck } from "lucide-react";

type Props = {
  name: string;
  rating: number;
  date: string;
  text: string;
  role?: string;
};

export const ReviewCard = ({ name, rating, date, text, role }: Props) => {
  return (
    <article className="relative h-full rounded-2xl bg-surface-elevated border border-border/70 card-pad shadow-card hover-lift overflow-hidden">
      <Quote className="absolute -top-3 right-4 h-24 w-24 text-primary/8" />
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < rating ? "fill-primary text-primary" : "text-primary/20"}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-display tracking-wider">
            <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
            DOĞRULANMIŞ
          </div>
        </div>
        <p className="font-serif text-lg md:text-xl leading-relaxed text-foreground/85 italic mb-7">
          "{text}"
        </p>
        <div className="flex items-center gap-3 pt-5 border-t border-border/60">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-gold text-primary-foreground font-display text-sm shadow-soft">
            {name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
          </div>
          <div>
            <div className="font-medium text-sm text-foreground">{name}</div>
            <div className="text-xs text-muted-foreground">
              {role && <>{role} · </>}{date}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
