import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import es from "./locales/es.json";
import en from "./locales/en.json";

const languageTag = "es";   // o "en"

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: "v3",
    lng: languageTag,
    fallbackLng: "en",
    resources: {
      es: { translation: es },
      en: { translation: en }
    }
  });

export default i18n;
