import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { Calendar as CalendarIcon, CheckCircle2, Users, Clock, User, Phone } from "lucide-react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const TIMES = ["12:00", "12:30", "13:00", "13:30", "14:00", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];

const schema = z.object({
  name: z.string().trim().min(2, "İsim en az 2 karakter olmalı").max(80),
  phone: z.string().trim().regex(/^[0-9+\s()-]{10,20}$/, "Geçerli bir telefon giriniz"),
  date: z.date({ required_error: "Tarih seçiniz" }),
  time: z.string().min(1, "Saat seçiniz"),
  people: z.string().min(1, "Kişi sayısı seçiniz"),
  note: z.string().max(300).optional(),
});

const Reservations = () => {
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState("");
  const [people, setPeople] = useState("");
  const [success, setSuccess] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      date,
      time,
      people,
      note: String(fd.get("note") ?? ""),
    };
    const res = schema.safeParse(data);
    if (!res.success) {
      toast.error(res.error.issues[0]?.message ?? "Lütfen formu kontrol edin");
      return;
    }
    setSuccess(true);
    toast.success("Rezervasyon talebiniz alındı!", {
      description: `${format(data.date!, "d MMMM yyyy", { locale: tr })} · ${data.time}`,
    });
  };

  if (success) {
    return (
      <>
        <PageHero eyebrow="REZERVASYON" title="Rezervasyon" />
        <section className="section-y-lg">
          <div className="container max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center card-pad-lg rounded-3xl border border-primary/30 bg-surface shadow-elegant grain"
            >
              <div className="mx-auto mb-7 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-gold text-primary-foreground">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-light mb-5">
                Teşekkürler!
              </h2>
              <p className="text-muted-foreground mb-10 leading-relaxed">
                Rezervasyon talebiniz başarıyla alındı. En kısa sürede sizi arayarak
                onay vereceğiz. Sizi ağırlamak için sabırsızlanıyoruz.
              </p>
              <Button variant="ghostGold" onClick={() => { setSuccess(false); setDate(undefined); setTime(""); setPeople(""); }}>
                Yeni Rezervasyon
              </Button>
            </motion.div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="REZERVASYON"
        title="Masanızı Ayırtın"
        description="Birkaç dakikanızı ayırın, geri kalanını biz halledelim. Onay için sizi arayacağız."
      />

      <section className="section-y-lg">
        <div className="container max-w-3xl">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            onSubmit={onSubmit}
            className="rounded-3xl border border-border bg-surface card-pad-lg shadow-elegant"
          >
            <div className="grid gap-6 md:gap-7 md:grid-cols-2">
              <div className="space-y-2.5">
                <Label htmlFor="name" className="flex items-center gap-2 text-xs font-display tracking-[0.2em] text-muted-foreground">
                  <User className="h-3 w-3" /> AD SOYAD
                </Label>
                <Input id="name" name="name" placeholder="Adınız Soyadınız" required maxLength={80} className="h-12 bg-background border-border focus:border-primary" />
              </div>

              <div className="space-y-2.5">
                <Label htmlFor="phone" className="flex items-center gap-2 text-xs font-display tracking-[0.2em] text-muted-foreground">
                  <Phone className="h-3 w-3" /> TELEFON
                </Label>
                <Input id="phone" name="phone" type="tel" placeholder="0545 593 25 36" required maxLength={20} className="h-12 bg-background border-border focus:border-primary" />
              </div>

              <div className="space-y-2.5">
                <Label className="flex items-center gap-2 text-xs font-display tracking-[0.2em] text-muted-foreground">
                  <CalendarIcon className="h-3 w-3" /> TARİH
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "h-12 w-full justify-start font-normal bg-background",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon />
                      {date ? format(date, "d MMMM yyyy", { locale: tr }) : "Tarih seçiniz"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2.5">
                <Label className="flex items-center gap-2 text-xs font-display tracking-[0.2em] text-muted-foreground">
                  <Clock className="h-3 w-3" /> SAAT
                </Label>
                <Select value={time} onValueChange={setTime}>
                  <SelectTrigger className="h-12 bg-background">
                    <SelectValue placeholder="Saat seçiniz" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIMES.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2.5 md:col-span-2">
                <Label className="flex items-center gap-2 text-xs font-display tracking-[0.2em] text-muted-foreground">
                  <Users className="h-3 w-3" /> KİŞİ SAYISI
                </Label>
                <Select value={people} onValueChange={setPeople}>
                  <SelectTrigger className="h-12 bg-background">
                    <SelectValue placeholder="Kaç kişi?" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <SelectItem key={n} value={String(n)}>{n} kişi</SelectItem>
                    ))}
                    <SelectItem value="10+">10+ kişi (özel etkinlik)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2.5 md:col-span-2">
                <Label htmlFor="note" className="text-xs font-display tracking-[0.2em] text-muted-foreground">
                  ÖZEL NOT (OPSİYONEL)
                </Label>
                <textarea
                  id="note"
                  name="note"
                  rows={3}
                  maxLength={300}
                  placeholder="Doğum günü, alerji, özel istek..."
                  className="w-full rounded-md bg-background border border-border focus:border-primary outline-none p-3.5 text-sm resize-none"
                />
              </div>
            </div>

            <Button type="submit" variant="gold" size="xl" className="w-full mt-10">
              Rezervasyonu Tamamla
            </Button>

            <p className="mt-6 text-xs text-center text-muted-foreground">
              Bilgileriniz yalnızca rezervasyon onayı için kullanılacaktır.
            </p>
          </motion.form>
        </div>
      </section>
    </>
  );
};

export default Reservations;
