import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { STOCK } from "@/lib/stock-images";

const FEATURED = [
  {
    title: "Türk Kahvesi",
    desc: "Cezvede ağır ateşte pişer, yanında lokumla gelir. Sade, orta, şekerli — siz seçin.",
    img: STOCK.featured[0],
    tag: "12 YILDIR AYNI",
  },
  {
    title: "Serpme Kahvaltı",
    desc: "Trakya peynirleri, Muğla balı, mahalle fırınının ekmeği. İki kişiden başlar, üç saat sürer.",
    img: STOCK.featured[1],
    tag: "EN ÇOK TERCİH EDİLEN",
  },
  {
    title: "Ev Yapımı Tatlılar",
    desc: "Cheesecake, brownie, sufle. Hepsi mutfağımızda, her gün taze yapılır. Hazır gelmez.",
    img: STOCK.featured[2],
    tag: "GÜNLÜK ÜRETİM",
  },
];

export const FeaturedMenu = () => {
  return (
    <section className="section-y relative">
      <div className="container">
        <SectionHeader
          eyebrow="SEVİLENLERDEN"
          title="Misafirlerimizin imza siparişleri"
          description="On yılı aşkın süredir aynı tutarlılıkta, aynı sevgiyle hazırladığımız üç klasik."
        />

        <div className="section-gap grid grid-gap md:grid-cols-3">
          {FEATURED.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-2xl bg-surface-elevated border border-border/70 shadow-card hover-lift"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent" />
                <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-background/95 backdrop-blur-sm text-[10px] font-display tracking-[0.2em] text-primary border border-primary/20 shadow-soft">
                  {item.tag}
                </div>
                <div className="absolute bottom-0 inset-x-0 p-6 md:p-8 text-background">
                  <h3 className="font-serif text-2xl md:text-3xl font-medium mb-2 group-hover:text-primary-glow transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-background/85">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 md:mt-16 text-center">
          <Button asChild variant="ghostGold" size="lg">
            <Link to="/menu">
              Tüm Menüyü Gör <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
