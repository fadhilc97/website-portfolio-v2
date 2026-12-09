import { en } from "./en";
import { id } from "./id";

export const languages = {
  en: "English",
  id: "Bahasa Indonesia",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "en";

const translations = { en, id } as const;

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in translations;
}

export function getTranslations(lang: string = defaultLang) {
  return translations[isLang(lang) ? lang : defaultLang];
}

export function getLocalizedPath(lang: Lang) {
  return `/${lang}/`;
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === "en" ? "id" : "en";
}
