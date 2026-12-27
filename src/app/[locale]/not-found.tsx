import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("nav");

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-primary text-sm font-medium tracking-[0.3em] uppercase">404</p>
      <Link
        href="/"
        className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
      >
        {t("home")}
      </Link>
    </main>
  );
}
