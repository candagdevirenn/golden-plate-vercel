import { motion } from "framer-motion";
import { Coffee, Wifi, Users, Award, Heart, Sparkles, MapPin, Clock4 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Counters } from "@/components/sections/Counters";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { STOCK } from "@/lib/stock-images";
import { RESTAURANT } from "@/lib/restaurant";

const SERVICES = [
  {
    icon: Coffee,
    title: "Mekanda Kahve",
    text: "Sabah erken açılır, gece geç kapanırız. Her saatte taze çekirdek, doğru sıcaklık, tutarlı tat.",
  },
  {
    icon: Users,
    title: "Grup & Kutlamalar",
    text: "Doğum günü, mezuniyet, küçük kutlamalar için özel masa hazırlıyoruz. Pasta ve sürpriz organizasyonu da bizden.",
  },
  {
    icon: Wifi,
    title: "Çalışma & Toplantı",
    text: "Sessiz köşeler, fiber wifi, prizli masalar. Saatlerce oturmak serbest, ek sipariş baskısı yok.",
  },
];

const VALUES = [
  { icon: Award, title: "12 yıllık tecrübe", text: "2013'ten beri aynı yerde, aynı sahip, aynı vizyon." },
  { icon: Heart, title: "Mahalle hissi", text: "Sürekli müşterimizi tanırız, ismiyle hitap ederiz." },
  { icon: Sparkles, title: "Tutarlı kalite", text: "Standart bozulmasın diye reçeteleri yıllardır değiştirmiyoruz." },
];

const About = () => {
  return (
    <>
      <PageHero
        eyebrow="HİKAYEMİZ"
        title="Mahallenin köşesi"
        description="2013 yılında küçük bir hayalle açıldık. Bugün Esenyurt'un sevilen bir cafesi olduk — ama hâlâ aynı sıcaklıkla."
      />

      {/* Story split */}
      <section className="section-y">
        <div className="container grid gap-14 lg:grid-cols-2 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elegant">
              <img src={STOCK.story} alt="Barista kahve hazırlıyor" loading="lazy" className="w-full h-[420px] md:h-[600px] object-cover" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-2 md:-right-6"
            >
              <div className="rounded-2xl bg-surface-elevated border border-primary/30 p-6 md:p-7 shadow-gold">
                <div className="font-serif text-4xl md:text-5xl text-gradient-gold leading-none">{RESTAURANT.openedYear}</div>
                <div className="text-xs tracking-wider text-muted-foreground mt-2">AÇILIŞ YILI</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="order-1 lg:order-2"
          >
            <div className="gold-divider font-display text-xs mb-7 justify-start">
              <span>BİZ KİMİZ</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light leading-tight mb-7 text-foreground">
              Küçük bir <span className="italic text-gradient-gold">cafe</span>, büyük bir alışkanlık.
            </h2>
            <div className="space-y-5 md:space-y-6 text-muted-foreground leading-relaxed">
              <p>
                KEYF-İ ALEM, 2013'te Mehterçeşme'de küçük bir mekan olarak açıldı. İlk gün
                sadece dört masamız vardı; bugün 80 kişilik kapasiteye ulaştık ama mahalle
                hissini hiç kaybetmedik.
              </p>
              <p>
                Bütün bu yıllar boyunca aynı sahip, aynı baş baristamız ve aynı reçetelerle
                devam ediyoruz. Bu yüzden 5 yıl önce içtiğiniz Türk kahvesi de, bugün
                içeceğiniz de aynı tatta.
              </p>
              <p className="font-serif text-xl italic text-foreground/90 border-l-2 border-primary pl-5">
                "İyi bir kahve, iyi bir sohbeti hak eder."
              </p>
            </div>

            {/* Hızlı bilgiler */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { icon: Clock4, text: `${RESTAURANT.yearsOpen}+ Yıl` },
                { icon: Users, text: `${RESTAURANT.capacity} Kişi` },
                { icon: MapPin, text: "Esenyurt" },
              ].map((b) => (
                <div key={b.text} className="flex flex-col items-center text-center p-4 md:p-5 rounded-xl bg-surface border border-border/70">
                  <b.icon className="h-5 w-5 text-primary mb-2" />
                  <span className="text-xs md:text-sm font-medium text-foreground">{b.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-y bg-gradient-cream border-y border-border/50">
        <div className="container">
          <div className="text-center header-stack-sm">
            <div className="gold-divider font-display text-xs mb-6">
              <span>DEĞERLERİMİZ</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground">
              Bizi biz yapan üç şey.
            </h2>
          </div>
          <div className="grid grid-gap md:grid-cols-3">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="card-pad rounded-2xl bg-background border border-border text-center shadow-soft"
              >
                <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-2xl mb-3 text-foreground">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-y relative">
        <div className="container">
          <div className="text-center header-stack-sm">
            <div className="gold-divider font-display text-xs mb-6">
              <span>NE SUNUYORUZ</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground">
              Sade ve net.
            </h2>
          </div>

          <div className="grid grid-gap md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -8 }}
                className="group relative card-pad-lg rounded-2xl bg-surface-elevated border border-border hover:border-primary/40 text-center transition-colors shadow-soft"
              >
                <div className="mx-auto mb-7 inline-flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-2xl bg-gradient-gold text-primary-foreground shadow-soft">
                  <s.icon className="h-6 w-6 md:h-7 md:w-7" />
                </div>
                <h3 className="font-serif text-2xl font-medium mb-4 text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team image */}
      <section className="section-y">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid gap-12 lg:gap-16 lg:grid-cols-2 items-center"
          >
            <div>
              <div className="gold-divider font-display text-xs mb-7 justify-start">
                <span>EKİBİMİZ</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light leading-tight mb-7 text-foreground">
                Tanıdık yüzler, <br />
                <span className="italic text-gradient-gold">aynı kadro.</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Baş baristamız Murat 9 yıldır bizimle. Salon sorumlusu Ayla 6, mutfak ekibimiz
                ortalama 5 yıllık. Bu süreklilik, hizmet kalitemizin sırrı.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Sürekli müşterimizin sevdiği masayı, sevdiği siparişi biliyoruz. Yeni gelenleri
                ise tıpkı eskiler gibi karşılıyoruz — buranın havası bu.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <img src={STOCK.team} alt="KEYF-İ ALEM ekibi" loading="lazy" className="w-full h-[380px] md:h-[500px] object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      <Counters />
      <ReservationCTA />
    </>
  );
};

export default About;
