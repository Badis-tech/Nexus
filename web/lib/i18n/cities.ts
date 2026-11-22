// Arabic and French names for Tunisian cities, so a city can be shown the way
// its street plates show it. Unknown cities are shown as typed.
const CITIES: [fr: string, ar: string, ...aliases: string[]][] = [
  ["Tunis", "تونس"],
  ["Ariana", "أريانة"],
  ["Ben Arous", "بن عروس"],
  ["La Manouba", "منوبة", "manouba"],
  ["Nabeul", "نابل"],
  ["Zaghouan", "زغوان"],
  ["Bizerte", "بنزرت"],
  ["Béja", "باجة"],
  ["Jendouba", "جندوبة"],
  ["Le Kef", "الكاف", "kef", "el kef"],
  ["Siliana", "سليانة"],
  ["Sousse", "سوسة"],
  ["Monastir", "المنستير"],
  ["Mahdia", "المهدية"],
  ["Sfax", "صفاقس"],
  ["Kairouan", "القيروان"],
  ["Kasserine", "القصرين"],
  ["Sidi Bouzid", "سيدي بوزيد"],
  ["Gabès", "قابس"],
  ["Médenine", "مدنين"],
  ["Tataouine", "تطاوين"],
  ["Gafsa", "قفصة"],
  ["Tozeur", "توزر"],
  ["Kébili", "قبلي"],
  ["La Marsa", "المرسى", "marsa"],
  ["Carthage", "قرطاج"],
  ["La Goulette", "حلق الوادي", "goulette"],
  ["Hammamet", "الحمامات"],
  ["Djerba", "جربة", "jerba"],
  ["Zarzis", "جرجيس"],
  ["Msaken", "مساكن"],
  ["Hammam-Lif", "حمام الأنف", "hammam lif"],
  ["Le Bardo", "باردو", "bardo"],
];

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ًͯ-ْ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/[-_]+/g, " ")
    .trim()
    .toLowerCase();

const INDEX = new Map<string, { fr: string; ar: string }>();
for (const [fr, ar, ...aliases] of CITIES) {
  const entry = { fr, ar };
  for (const key of [fr, ar, ...aliases]) INDEX.set(norm(key), entry);
}

export function findCity(name: string) {
  return INDEX.get(norm(name)) ?? null;
}
