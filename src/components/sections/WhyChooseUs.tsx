import { motion } from "framer-motion";
import { Coffee, Wifi, Leaf, Heart, Clock4, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const FEATURES = [
  {
    icon: Coffee,
    title: "Her sabah taze çekirdek",
    text: "Kahvelerimiz günün başında taze çekiliyor. Türk kahvesinden V60'a, espresso bazlılardan filtreye — her demleme tutarlı kalsın diye baristamız sürekli aynı.",
  },
  {
    icon: Wifi,
    title: "Çalışmak isteyene ayrı köşe",
    text: "Hızlı fiber internet, prizli masalar, gürültüden uzak bir bölüm. Laptop'unuzu açıp saatlerce oturabilir, kimsenin bakışından çekinmezsiniz.",
  },
  {
    icon: Leaf,
    title: "Kahvaltı malzemesi yerel",
    text: "Peynirleri Trakya'dan, balı Muğla'dan, ekmeği her sabah mahallenin fırınından alıyoruz. Serpme kahvaltıda gördüğünüz her şey bilinen bir kaynaktan.",
  },
  {
    icon: Heart,
    title: "Tanıdık personel",
    text: "Garsonlarımızın çoğu 5 yılı aşkın bizimle. Sürekli müşterimizin sevdiği masayı, sevdiği siparişi biliyoruz. Yeni gelene de aynı sıcaklıkla yaklaşırız.",
  },
  {
    icon: Clock4,
    title: "Geç saate kadar açık",
    text: "Cuma ve cumartesi gece 01:00'a, hafta içi 23:00'a kadar buradayız. Akşamüstü bir kahve ya da gece bir tatlı için her zaman uğrayabilirsiniz.",
  },
  {
    icon: ShieldCheck,
    title: "Hijyen sertifikalı mutfak",
    text: "Mutfak ve servis alanlarımız İstanbul Büyükşehir denetiminden geçer. Sözle değil, belge ile. Çocuklu aileler huzurla gelebilir.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="section-y relative">
      <div className="container">
        <SectionHeader
          eyebrow="NEDEN BİZ"
          title="Süslü laflar değil, somut sebepler."
          description="12 yıldır aynı yerde olmamızın arkasında, çoğu cafeyle aramızı açan birkaç basit detay var."
        />

        <div className="section-gap grid grid-gap sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative card-pad rounded-2xl bg-surface-elevated border border-border/70 shadow-soft hover:shadow-elegant hover:border-primary/40 transition-all"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <motion.div
                whileHover={{ rotate: 8, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="mb-6 inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/25 text-primary"
              >
                <f.icon className="h-6 w-6 md:h-7 md:w-7" />
              </motion.div>
              <h3 className="font-serif text-xl md:text-2xl font-medium mb-3 text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
