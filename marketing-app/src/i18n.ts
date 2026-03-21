import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';
import ChainedBackend from 'i18next-chained-backend';

/**
 * 🔹 Dynamically determine the base URL for translation JSONs
 * If the app is running standalone, use current origin
 * If mounted in a container, use container origin + remote path
 */
const getBaseURL = () => {
  if (window.location.hostname === 'localhost') {
    // Dev: child app is likely running standalone
    return 'http://localhost:8001'; // child app dev server
  }

  // Production: adjust this to your deployed child app URL
  return 'https://your-child-app-domain.com';
};

const baseURL = getBaseURL();

i18n
  .use(ChainedBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    defaultNS: 'common',

    interpolation: {
      escapeValue: false, // React already escapes
    },

    backend: {
      backends: [Backend, Backend, Backend, Backend],
      backendOptions: [
        {
          // login page translations
          loadPath: `${baseURL}/locales/{{lng}}/login/{{ns}}.json`,
        },
        {
          // shared/common translations
          loadPath: `${baseURL}/locales/{{lng}}/{{ns}}.json`,
        },
        {
          // branch-selection page translations
          loadPath: `${baseURL}/locales/{{lng}}/branch-selection/{{ns}}.json`,
        },
        {
          // user-related translations
          loadPath: `${baseURL}/locales/{{lng}}/user/{{ns}}.json`,
        },
      ],
    },

    react: {
      useSuspense: true, // Show fallback while loading
    },
  });

export default i18n;