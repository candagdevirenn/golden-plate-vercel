import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export const SectionHeader = ({ eyebrow, title, description, align = "center", className }: Props) => {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div className={cn("gold-divider font-display text-[10px] md:text-xs mb-4 md:mb-5", align === "left" && "justify-start")}>
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] text-foreground">
        {title}
      </h2>
      {description && (
        <p className="mt-4 md:mt-5 text-sm md:text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
