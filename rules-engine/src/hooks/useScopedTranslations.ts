import { useTranslation } from 'react-i18next';

export const useScopedTranslations = (namespaces: string[] = []) => {
  const { t: translate, i18n } = useTranslation(namespaces);

  return { translate, i18n };
};
