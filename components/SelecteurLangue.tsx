"use client";

import { useLocale } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const labels: Record<string, string> = {
  fr: "Français",
  en: "English",
};

export default function SelecteurLangue() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  return (
    <select
      aria-label="Language"
      value={locale}
      disabled={isPending}
      onChange={(e) => {
        const nextLocale = e.target.value;
        startTransition(() => {
          router.replace(pathname, { locale: nextLocale });
        });
      }}
      className="rounded border border-zinc-300 bg-white px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-900"
    >
      {routing.locales.map((l) => (
        <option key={l} value={l}>
          {labels[l] ?? l}
        </option>
      ))}
    </select>
  );
}
