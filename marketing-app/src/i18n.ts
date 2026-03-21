import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';
import ChainedBackend from 'i18next-chained-backend';

i18n
  .use(ChainedBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',

    /**
     * ❌ DO NOT define `ns`
     * This prevents loading all namespaces on startup
     */
    defaultNS: 'common',

    interpolation: {
      escapeValue: false
    },

    backend: {
      backends: [
        Backend,
        Backend,
        Backend,
        Backend
      ],
      backendOptions: [
        {
          // login page translations
          loadPath: '/locales/{{lng}}/login/{{ns}}.json'
        },
        {
          // shared/common translations
          loadPath: '/locales/{{lng}}/{{ns}}.json'
        },
        {
          // branch-selection page translations
          loadPath: '/locales/{{lng}}/branch-selection/{{ns}}.json'
        },
        {
          // user related translations
          loadPath: '/locales/{{lng}}/user/{{ns}}.json'
        }
      ]
    },

    react: {
      useSuspense: true
    }
  });

export default i18n;
