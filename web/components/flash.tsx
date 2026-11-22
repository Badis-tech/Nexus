import { Icon } from "./icons";

// Shows the ?error= / ?notice= message that server actions redirect with.
export function Flash({ params }: { params: Record<string, string | string[] | undefined> }) {
  const error = typeof params.error === "string" ? params.error : null;
  const notice = typeof params.notice === "string" ? params.notice : null;
  if (!error && !notice) return null;
  return <Note tone={error ? "error" : "info"} live>{error ?? notice}</Note>;
}

// A short message set apart from the page: an error, a confirmation, or a fact
// the reader must not miss (such as payments being in test mode).
export function Note({
  tone = "info",
  live = false,
  children,
}: {
  tone?: "info" | "error";
  live?: boolean;
  children: React.ReactNode;
}) {
  const error = tone === "error";
  return (
    <div
      role={live ? (error ? "alert" : "status") : undefined}
      className={`mb-4 flex gap-2.5 rounded-md border px-3.5 py-3 text-[0.9375rem] ${
        error ? "border-signal-deep/40 bg-signal-tint text-signal-deep" : "border-enamel/30 bg-enamel-tint text-enamel-deep"
      }`}
    >
      <Icon name={error ? "alert" : "info"} className="mt-0.5" />
      <p className="min-w-0 font-medium">{children}</p>
    </div>
  );
}

export type PageParams = Promise<Record<string, string | string[] | undefined>>;
