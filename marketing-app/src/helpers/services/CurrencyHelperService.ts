import { currencyMap } from '../constant/currency-mapper-constant';

export const formatCurrency = (value: number, locale: string): string => {
  const currency = currencyMap[locale] || 'USD'; // fallback to USD
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency
  }).format(value);
};
