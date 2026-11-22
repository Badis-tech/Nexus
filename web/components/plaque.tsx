import type { PlateText } from "@/lib/i18n";

// The page's name on an enamel plate: Arabic above, Latin below. The line in
// the reader's language is the heading; the other line is the same name again,
// so it is hidden from screen readers.
export function Plaque({
  text,
  sub,
  size = "lg",
  as: Tag = "h1",
}: {
  text: PlateText;
  sub?: React.ReactNode;
  size?: "lg" | "md";
  as?: "h1" | "h2" | "p";
}) {
  const lg = size === "lg";
  return (
    <div className={`plate ${lg ? "px-5 pt-5 pb-4" : "px-4 pt-4 pb-3.5"}`}>
      <Tag className="text-balance">
        {text.ar && (
          <span
            lang="ar"
            dir="rtl"
            aria-hidden={text.primary !== "ar" || undefined}
            className={`block leading-snug ${lg ? "text-[1.625rem]" : "text-[1.375rem]"}`}
          >
            {text.ar}
          </span>
        )}
        {text.latin && (
          <span
            lang={text.latinLang}
            dir="ltr"
            aria-hidden={(text.primary !== "latin" && text.ar !== null) || undefined}
            className={`plate-latin block leading-tight ${text.ar ? "mt-1" : ""} ${lg ? "text-xl" : "text-lg"}`}
          >
            {text.latin}
          </span>
        )}
      </Tag>
      {sub && <p className="mt-2 text-sm font-normal text-on-enamel">{sub}</p>}
    </div>
  );
}
