import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

type Messages = Record<string, unknown>;

const messageLoaders = {
  en: () => import("../../messages/en.json"),
  fr: () => import("../../messages/fr.json"),
  de: () => import("../../messages/de.json"),
  mg: () => import("../../messages/mg.json"),
} as const;

function isPlainObject(value: unknown): value is Messages {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Merge les messages de la locale avec ceux de l'anglais (langue de secours).
 * Une clé absente d'une traduction retombe ainsi sur l'anglais au lieu de planter.
 */
function mergeMessages(base: Messages, override: Messages): Messages {
  const result: Messages = { ...base };

  for (const [key, value] of Object.entries(override)) {
    const baseValue = result[key];
    result[key] =
      isPlainObject(baseValue) && isPlainObject(value)
        ? mergeMessages(baseValue, value)
        : value;
  }

  return result;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const defaultMessages = (await messageLoaders.en()).default as Messages;

  let messages = defaultMessages;
  if (locale !== routing.defaultLocale) {
    try {
      const localeMessages = (await messageLoaders[locale]()).default as Messages;
      messages = mergeMessages(defaultMessages, localeMessages);
    } catch (error) {
      console.error(
        `[i18n] Impossible de charger les messages pour "${locale}", repli sur "${routing.defaultLocale}".`,
        error,
      );
    }
  }

  return {
    locale,
    messages,
    timeZone: "Indian/Antananarivo",
    onError(error) {
      console.error(`[i18n] ${error.message}`);
    },
    getMessageFallback({ namespace, key }) {
      const path = [namespace, key].filter(Boolean).join(".");
      console.warn(`[i18n] Message manquant : "${path}" (locale: ${locale})`);
      return path;
    },
  };
});
