"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

export default function LocaleSwitcher() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("locales");
  const tSwitcher = useTranslations("localeSwitcher");
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const changeLocale = (nextLocale: AppLocale) => {
    if (nextLocale === locale) return;

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            disabled={isPending}
            className="h-9 gap-2 rounded-full px-3 hover:bg-primary/10 hover:text-primary"
            aria-label={tSwitcher("ariaLabel")}
          />
        }
      >
        <Languages className="size-4" aria-hidden="true" />
        <span className="text-xs font-medium">{t(locale)}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44 min-w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{tSwitcher("label")}</DropdownMenuLabel>
          {routing.locales.map((availableLocale) => (
            <DropdownMenuItem
              key={availableLocale}
              onClick={() => changeLocale(availableLocale)}
              disabled={isPending}
              data-active={availableLocale === locale}
              className="justify-between"
            >
              <span>{t(availableLocale)}</span>
              {availableLocale === locale && (
                <Check className="size-4 text-primary" aria-hidden="true" />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
