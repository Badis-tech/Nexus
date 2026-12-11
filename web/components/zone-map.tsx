import Link from "next/link";
import { pinPosition, zoneMapUrl } from "@/lib/staticmap";
import type { Zone } from "@/lib/zones";

const WIDTH = 480;
const HEIGHT = 300;

export interface ZoneJob {
  id: string;
  title: string;
  lat: number | null;
  lng: number | null;
  is_volunteer: boolean;
}

export function ZoneMap({ zone, jobs, label }: { zone: Zone; jobs: ZoneJob[]; label: string }) {
  const pinned = jobs.filter((j): j is ZoneJob & { lat: number; lng: number } => j.lat != null && j.lng != null);

  return (
    <div className="card overflow-hidden p-0">
      <div className="relative bg-ground" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={zoneMapUrl(zone, WIDTH, HEIGHT)}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {pinned.map((job) => {
          const { left, top } = pinPosition(zone, job, WIDTH, HEIGHT);
          return (
            <Link
              key={job.id}
              href={`/jobs/${job.id}`}
              title={job.title}
              aria-label={job.title}
              className={`map-pin ${job.is_volunteer ? "map-pin-volunteer" : ""}`}
              style={{ left: `${left}%`, top: `${top}%` }}
            />
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-2 p-3">
        <span>
          <bdi lang="ar" dir="rtl" className="block text-sm text-soft">{zone.ar}</bdi>
          <bdi className="block font-semibold">{zone.fr}</bdi>
        </span>
        <span className="tag">{label}</span>
      </div>
    </div>
  );
}
