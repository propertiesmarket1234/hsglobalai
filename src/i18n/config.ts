export type Locale = "en" | "zh" | "ru" | "es" | "fr";
export type NonDefaultLocale = "zh" | "ru" | "es" | "fr";

export interface LocaleInfo {
  code: Locale;
  name: string;
  nativeName: string;
  flag: string;
}

export const defaultLocale: Locale = "en";
export const supportedLocales: readonly Locale[] = ["en", "zh", "ru", "es", "fr"];
export const nonDefaultLocales: readonly NonDefaultLocale[] = ["zh", "ru", "es", "fr"];

export const locales: Record<Locale, LocaleInfo> = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "EN",
  },
  zh: {
    code: "zh",
    name: "Chinese",
    nativeName: "Chinese (中文)",
    flag: "ZH",
  },
  ru: {
    code: "ru",
    name: "Russian",
    nativeName: "Russian (Русский)",
    flag: "RU",
  },
  es: {
    code: "es",
    name: "Spanish",
    nativeName: "Spanish (Español)",
    flag: "ES",
  },
  fr: {
    code: "fr",
    name: "French",
    nativeName: "French (Français)",
    flag: "FR",
  },
};

export const LOCAL_STORAGE_LANG_KEY = "hsglobalai_lang_pref";

export function isValidLocale(locale: string): locale is Locale {
  return (supportedLocales as readonly string[]).includes(locale as Locale);
}

export function isValidNonDefaultLocale(locale: string): locale is NonDefaultLocale {
  return (nonDefaultLocales as readonly string[]).includes(locale);
}

/** Extracts the valid Locale from a pathname (e.g. /zh/products -> "zh", /products -> "en") */
export function getLocaleFromPathname(pathname: string): Locale {
  if (!pathname) return defaultLocale;
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isValidNonDefaultLocale(segments[0])) {
    return segments[0] as Locale;
  }
  return defaultLocale;
}

/** Strips any leading locale prefix (/zh, /ru, /es, /fr) from the pathname */
export function stripLocalePrefix(pathname: string): string {
  if (!pathname) return "/";
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isValidNonDefaultLocale(segments[0])) {
    const remaining = segments.slice(1);
    return remaining.length > 0 ? `/${remaining.join("/")}` : "/";
  }
  return pathname;
}

/** Gets the target localized path for a given pathname and locale */
export function getLocalizedPath(currentPathname: string, targetLocale: Locale): string {
  const basePath = stripLocalePrefix(currentPathname);
  if (targetLocale === "en") {
    return basePath;
  }
  return basePath === "/" ? `/${targetLocale}` : `/${targetLocale}${basePath}`;
}

export const OG_LOCALE_MAP: Record<Locale, string> = {
  en: "en_US",
  zh: "zh_CN",
  ru: "ru_RU",
  es: "es_ES",
  fr: "fr_FR",
};

export function getOpenGraphLocale(lang?: string): string {
  if (lang && isValidLocale(lang)) {
    return OG_LOCALE_MAP[lang];
  }
  return OG_LOCALE_MAP.en;
}

/** Gets full SEO alternates (canonical and hreflang annotations) for a path and language */
export function getLocalizedAlternates(path: string, lang?: string) {
  const baseUrl = "https://www.hsglobalai.com";
  const cleanPath = stripLocalePrefix(path);
  const pathSuffix = cleanPath === "/" ? "" : cleanPath;
  const canonicalUrl = (lang && lang !== "en") ? `${baseUrl}/${lang}${pathSuffix}` : `${baseUrl}${pathSuffix}`;

  return {
    canonical: canonicalUrl,
    languages: {
      en: `${baseUrl}${pathSuffix}`,
      zh: `${baseUrl}/zh${pathSuffix}`,
      ru: `${baseUrl}/ru${pathSuffix}`,
      es: `${baseUrl}/es${pathSuffix}`,
      fr: `${baseUrl}/fr${pathSuffix}`,
      "x-default": `${baseUrl}${pathSuffix}`,
    },
  };
}
