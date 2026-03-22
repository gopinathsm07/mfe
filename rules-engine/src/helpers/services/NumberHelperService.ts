export const toFixed = (value: number, decimals: number = 2): string => value.toFixed(decimals);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isNumber = (value: any): boolean => typeof value === 'number' && !isNaN(value);

export const isPositive = (value: number): boolean => isNumber(value) && value > 0;

export const isNegative = (value: number): boolean => isNumber(value) && value < 0;

export const round = (value: number): number => Math.round(value);

export const ceil = (value: number): number => Math.ceil(value);

export const floor = (value: number): number => Math.floor(value);

export const parseNumber = (value: string): number => parseFloat(value.replace(/,/g, ''));

export const percentage = (part: number, total: number): number => (total === 0 ? 0 : (part / total) * 100);

export const randomInRange = (min: number, max: number): number => Math.floor(Math.random() * (max - min + 1)) + min;
