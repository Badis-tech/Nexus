import { getI18n } from "@/lib/i18n";
import { Icon } from "@/components/icons";
import { JOB_PHOTO_LIMIT, jobPhotoUrl, type JobPhoto, type JobPhotoKind } from "@/lib/site";
import { deleteJobPhoto, uploadJobPhoto } from "@/app/jobs/actions";

// One gallery, "brief" (what the job needs) or "done" (proof it is
// finished): the grid of what's there, plus an upload form if this viewer
// is allowed to add more. Hidden entirely when there is nothing to show and
// nothing this viewer could add.
export async function JobPhotoSection({
  jobId,
  kind,
  photos,
  canUpload,
  viewerId,
}: {
  jobId: string;
  kind: JobPhotoKind;
  photos: JobPhoto[];
  canUpload: boolean;
  viewerId: string | null;
}) {
  const { t } = await getI18n();
  if (photos.length === 0 && !canUpload) return null;
  const atLimit = photos.length >= JOB_PHOTO_LIMIT;
  const strings =
    kind === "brief"
      ? { title: t.jobPhotos.briefTitle, hint: t.jobPhotos.briefHint }
      : { title: t.jobPhotos.doneTitle, hint: t.jobPhotos.doneHint };

  return (
    <section className="mt-5">
      <h2 className="text-lg font-bold">{strings.title}</h2>
      <p className="mt-0.5 text-sm text-soft">{strings.hint}</p>

      {photos.length > 0 && (
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {photos.map((photo) => (
            <li key={photo.id} className="relative aspect-square overflow-hidden rounded-md border border-line bg-ground">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={jobPhotoUrl(photo.path)} alt="" className="h-full w-full object-cover" />
              {viewerId === photo.uploader_id && (
                <form action={deleteJobPhoto} className="absolute top-1 end-1">
                  <input type="hidden" name="job_id" value={jobId} />
                  <input type="hidden" name="path" value={photo.path} />
                  <button
                    type="submit"
                    aria-label={t.jobPhotos.remove}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/70 text-white hover:bg-signal"
                  >
                    <Icon name="trash" size={15} />
                  </button>
                </form>
              )}
            </li>
          ))}
        </ul>
      )}

      {canUpload &&
        (atLimit ? (
          <p className="mt-2 text-sm text-soft">{t.jobPhotos.limitReached(JOB_PHOTO_LIMIT)}</p>
        ) : (
          <form action={uploadJobPhoto} className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end">
            <input type="hidden" name="job_id" value={jobId} />
            <input type="hidden" name="kind" value={kind} />
            <div className="flex-1">
              <label className="sr-only" htmlFor={`photo-${kind}`}>{t.jobPhotos.choose}</label>
              <input className="input" id={`photo-${kind}`} type="file" name="photo" accept="image/*" required />
            </div>
            <button className="btn shrink-0" type="submit">
              <Icon name="camera" size={18} />
              {t.jobPhotos.add}
            </button>
          </form>
        ))}
    </section>
  );
}
