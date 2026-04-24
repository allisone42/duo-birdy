import { Language } from "../i18n/translations";

const LANGUAGE_KEY = "duo-birdy.language";

export async function getSavedLanguage() {
  if (typeof localStorage === "undefined") {
    return "de" satisfies Language;
  }

  const rawValue = localStorage.getItem(LANGUAGE_KEY);
  return rawValue === "en" ? "en" : "de";
}

export async function saveLanguage(language: Language) {
  if (typeof localStorage === "undefined") {
    return;
  }

  localStorage.setItem(LANGUAGE_KEY, language);
}
