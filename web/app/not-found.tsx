import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import { Plaque } from "@/components/plaque";

export default async function NotFound() {
  const { t, titlePlate } = await getI18n();
  return (
    <div className="mx-auto max-w-sm">
      <Plaque text={titlePlate("notFound")} size="md" />
      <div className="card mt-2">
        <p>{t.notFound.body}</p>
        <Link href="/" className="btn mt-3 w-full">{t.notFound.home}</Link>
      </div>
    </div>
  );
}
