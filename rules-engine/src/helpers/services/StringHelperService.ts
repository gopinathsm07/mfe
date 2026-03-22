export const trim = (value: string): string => value?.trim() || '';

export const isEmpty = (value: string | null | undefined): boolean => !value || value.trim().length === 0;

export const toLowerCase = (value: string): string => value?.toLowerCase() || '';

export const toUpperCase = (value: string): string => value?.toUpperCase() || '';

export const capitalize = (value: string): string =>
  value?.charAt(0).toUpperCase() + value.slice(1).toLowerCase() || '';

export const removeExtraSpaces = (value: string): string => value?.replace(/\s+/g, ' ').trim() || '';

export const contains = (value: string, search: string): boolean => value?.includes(search);

export const startsWith = (value: string, prefix: string): boolean => value?.startsWith(prefix);

export const endsWith = (value: string, suffix: string): boolean => value?.endsWith(suffix);

export const truncate = (value: string, length: number): string =>
  value?.length > length ? `${value.slice(0, length)}...` : value;

export const padLeft = (value: string, length: number, char: string = ' '): string => value.padStart(length, char);

export const padRight = (value: string, length: number, char: string = ' '): string => value.padEnd(length, char);
