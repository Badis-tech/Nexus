// The six Greater Tunis zones shown as small maps on a worker's dashboard.
// Centres and zoom are tuned by hand so each capture reads as that place;
// bbox is a generous catchment used to bucket a job into a zone when it has
// real coordinates. cityMatches buckets jobs that only have a typed city.
export interface Zone {
  key: string;
  fr: string;
  ar: string;
  lat: number;
  lng: number;
  zoom: number;
  bbox: { minLat: number; maxLat: number; minLng: number; maxLng: number };
  cityMatches: string[];
}

function box(lat: number, lng: number, spread: number) {
  return { minLat: lat - spread, maxLat: lat + spread, minLng: lng - spread, maxLng: lng + spread };
}

export const ZONES: Zone[] = [
  {
    key: "tunis",
    fr: "Tunis",
    ar: "تونس",
    lat: 36.8065,
    lng: 10.1815,
    zoom: 13,
    bbox: box(36.8065, 10.1815, 0.035),
    cityMatches: ["tunis"],
  },
  {
    key: "ariana",
    fr: "Ariana",
    ar: "أريانة",
    lat: 36.8625,
    lng: 10.1956,
    zoom: 13,
    bbox: box(36.8625, 10.1956, 0.035),
    cityMatches: ["ariana"],
  },
  {
    key: "ben-arous",
    fr: "Ben Arous",
    ar: "بن عروس",
    lat: 36.7533,
    lng: 10.2282,
    zoom: 13,
    bbox: box(36.7533, 10.2282, 0.035),
    cityMatches: ["ben arous"],
  },
  {
    key: "mornag",
    fr: "Mornag",
    ar: "مرناق",
    lat: 36.7167,
    lng: 10.25,
    zoom: 13,
    bbox: box(36.7167, 10.25, 0.035),
    cityMatches: ["mornag", "morneg"],
  },
  {
    key: "marsa",
    fr: "La Marsa",
    ar: "المرسى",
    lat: 36.8787,
    lng: 10.3253,
    zoom: 14,
    bbox: box(36.8787, 10.3253, 0.025),
    cityMatches: ["la marsa", "marsa"],
  },
  {
    key: "gammarth",
    fr: "Gammarth",
    ar: "قمرت",
    lat: 36.9167,
    lng: 10.3167,
    zoom: 14,
    bbox: box(36.9167, 10.3167, 0.025),
    cityMatches: ["gammarth"],
  },
];

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();

export interface ZonableJob {
  city: string;
  lat: number | null;
  lng: number | null;
}

// Coordinates win when a job has them (set when its poster used "use my
// current location"); otherwise fall back to matching its typed city.
export function jobInZone(job: ZonableJob, zone: Zone): boolean {
  if (job.lat != null && job.lng != null) {
    return (
      job.lat >= zone.bbox.minLat &&
      job.lat <= zone.bbox.maxLat &&
      job.lng >= zone.bbox.minLng &&
      job.lng <= zone.bbox.maxLng
    );
  }
  const city = norm(job.city);
  return zone.cityMatches.some((m) => city.includes(m));
}
