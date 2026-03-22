/* eslint-disable @typescript-eslint/no-explicit-any */

export const isEmptyArray = (arr: any[]): boolean => !arr || arr.length === 0;

export const chunkArray = <T>(arr: T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) => arr.slice(i * size, i * size + size));

export const flattenArray = <T>(arr: any[]): T[] => arr.flat();
