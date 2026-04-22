// Cafe-odaklı menü — fiyat yok, görsel yok. Sadece kategori + isim + kısa açıklama.

export type MenuCategory = "Kahveler" | "Sıcak İçecekler" | "Soğuk İçecekler" | "Kahvaltı" | "Atıştırmalıklar" | "Tatlılar";

export type MenuItem = {
  id: string;
  title: string;
  description: string;
  category: MenuCategory;
  badge?: string;
};

export const MENU_CATEGORIES: MenuCategory[] = [
  "Kahveler",
  "Sıcak İçecekler",
  "Soğuk İçecekler",
  "Kahvaltı",
  "Atıştırmalıklar",
  "Tatlılar",
];

export const MENU: MenuItem[] = [
  // Kahveler
  { id: "turk-kahvesi", title: "Türk Kahvesi", description: "Cezvede pişen, lokum eşliğinde sunulan klasik.", category: "Kahveler", badge: "Klasik" },
  { id: "espresso", title: "Espresso", description: "Yoğun aroma, kısa fincanda saf çekirdek.", category: "Kahveler" },
  { id: "americano", title: "Americano", description: "Espresso üzerine sıcak su, dengeli ve sade.", category: "Kahveler" },
  { id: "latte", title: "Caffè Latte", description: "Espresso ve buharda ısıtılmış ipeksi süt.", category: "Kahveler" },
  { id: "cappuccino", title: "Cappuccino", description: "Espresso, süt ve bol köpük. Klasik İtalyan dokunuşu.", category: "Kahveler" },
  { id: "filtre", title: "Filtre Kahve", description: "Günün çekirdeği, V60 demlemeyle.", category: "Kahveler" },
  { id: "mocha", title: "Mocha", description: "Espresso, süt ve gerçek bitter çikolata.", category: "Kahveler" },

  // Sıcak içecekler
  { id: "cay", title: "Demli Çay", description: "İnce belli bardakta, taze demlenmiş.", category: "Sıcak İçecekler" },
  { id: "bitki-cayi", title: "Bitki Çayları", description: "Ihlamur, papatya, adaçayı, rezene.", category: "Sıcak İçecekler" },
  { id: "salep", title: "Salep", description: "Üzeri tarçınlı, kış akşamlarına özel.", category: "Sıcak İçecekler" },
  { id: "sicak-cikolata", title: "Sıcak Çikolata", description: "Krema ve bitter çikolata sosuyla.", category: "Sıcak İçecekler" },

  // Soğuk içecekler
  { id: "limonata", title: "Ev Yapımı Limonata", description: "Taze limon, nane, az şeker.", category: "Soğuk İçecekler", badge: "Taze" },
  { id: "ice-latte", title: "Ice Latte", description: "Buz üzerinde espresso ve soğuk süt.", category: "Soğuk İçecekler" },
  { id: "ice-americano", title: "Ice Americano", description: "Buzlu, sade, ferahlatıcı.", category: "Soğuk İçecekler" },
  { id: "milkshake", title: "Milkshake", description: "Çikolata, vanilya veya çilek.", category: "Soğuk İçecekler" },
  { id: "smoothie", title: "Meyve Smoothie", description: "Mevsim meyveleri ve yoğurt.", category: "Soğuk İçecekler" },

  // Kahvaltı
  { id: "serpme", title: "Serpme Kahvaltı", description: "Peynir çeşitleri, zeytin, reçel, bal-kaymak, sahanda yumurta.", category: "Kahvaltı", badge: "Popüler" },
  { id: "menemen", title: "Menemen", description: "Domates, biber ve yumurta. Yanında taze ekmek.", category: "Kahvaltı" },
  { id: "sahanda", title: "Sahanda Yumurta", description: "Sucuklu veya pastırmalı seçenekleri.", category: "Kahvaltı" },
  { id: "omlet", title: "Omlet", description: "Peynirli, mantarlı veya sebzeli.", category: "Kahvaltı" },
  { id: "kasarli-tost", title: "Kaşarlı Tost", description: "Çıtır ekmek arasında bol kaşar.", category: "Kahvaltı" },

  // Atıştırmalıklar
  { id: "patates", title: "Çıtır Patates", description: "Yanında ketçap ve mayonez.", category: "Atıştırmalıklar" },
  { id: "nachos", title: "Nachos", description: "Cheddar sos, jalapeño ve guacamole.", category: "Atıştırmalıklar" },
  { id: "kumru", title: "Kumru", description: "Sucuk, sosis, kaşar ve domates.", category: "Atıştırmalıklar" },
  { id: "club", title: "Club Sandviç", description: "Tavuk, marul, domates ve patates eşliğinde.", category: "Atıştırmalıklar" },
  { id: "salata", title: "Mevsim Salatası", description: "Taze yeşillikler, domates, salatalık, limon sosu.", category: "Atıştırmalıklar" },

  // Tatlılar
  { id: "cheesecake", title: "Cheesecake", description: "Frambuaz veya orman meyveli.", category: "Tatlılar" },
  { id: "browni", title: "Sıcak Brownie", description: "Yanında vanilyalı dondurma.", category: "Tatlılar", badge: "Şefin Önerisi" },
  { id: "sufle", title: "Çikolatalı Sufle", description: "İçi akışkan, üzeri pudra şekerli.", category: "Tatlılar" },
  { id: "tiramisu", title: "Tiramisu", description: "Mascarpone, kahve ve kakao.", category: "Tatlılar" },
  { id: "kup", title: "Meyveli Dondurma Kupu", description: "Üç top dondurma, mevsim meyveleri.", category: "Tatlılar" },
];

// İnandırıcı, hep 5 yıldızlı yorumlar — gerçek müşteri tonunda.
export const REVIEWS = [
  {
    name: "Ayşe Y.",
    rating: 5,
    date: "geçen hafta",
    text: "Mahallenin en güzel cafelerinden. Kahvesi gerçekten iyi, personel çok ilgili. Arkadaşlarla buluşma yerimiz oldu.",
    role: "Mahalleli",
  },
  {
    name: "Mehmet K.",
    rating: 5,
    date: "2 hafta önce",
    text: "Pazar sabahı kahvaltıya gittik. Her şey taze, çayı sınırsız. Fiyat-performans gayet iyi. Tekrar geleceğiz.",
    role: "Aile Kahvaltısı",
  },
  {
    name: "Zeynep D.",
    rating: 5,
    date: "geçen ay",
    text: "Ders çalışmak için sık sık geliyorum, wifi hızlı, mekan sakin. Brownieyi mutlaka deneyin.",
    role: "Öğrenci",
  },
  {
    name: "Can Ö.",
    rating: 5,
    date: "3 gün önce",
    text: "Doğum günü için sürpriz organize ettiler, çok ilgililerdi. Sunum güzeldi, herkes memnun kaldı.",
    role: "Doğum Günü",
  },
  {
    name: "Elif Ş.",
    rating: 5,
    date: "1 ay önce",
    text: "Türk kahvesi tam kıvamında. Yanında ikram edilen lokum da hoş bir detay. Ortam huzurlu.",
    role: "Sürekli Müşteri",
  },
  {
    name: "Burak A.",
    rating: 5,
    date: "5 gün önce",
    text: "İş görüşmesi için tercih ettim, sessiz bir köşe ayarladılar. Latteleri çok başarılı.",
    role: "İş Görüşmesi",
  },
  {
    name: "Selin M.",
    rating: 5,
    date: "2 gün önce",
    text: "Cheesecake harikaydı, ev yapımı limonata ferahlatıcı. Garsonlar güleryüzlü.",
    role: "Tatlı Sever",
  },
  {
    name: "Onur T.",
    rating: 5,
    date: "geçen hafta",
    text: "Esenyurt'ta gidilebilecek nadir kaliteli mekanlardan. Atmosfer rahat, müzik seçimi güzel.",
    role: "Yerel Rehber",
  },
  {
    name: "Derya K.",
    rating: 5,
    date: "10 gün önce",
    text: "Akşamüstü çay-kek için uğradık, çok keyif aldık. Personel her şeyle ilgilendi, teşekkürler.",
    role: "Çay Saati",
  },
];
