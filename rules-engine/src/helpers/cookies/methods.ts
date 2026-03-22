import { getCookie, setCookie, eraseCookie } from './cookies';

export const getAccessToken = () => {
  return getCookie(import.meta.env.VITE_ACCESS_TOKEN_KEY ?? '');
};
export const getRefreshToken = () => {
  return getCookie(import.meta.env.VITE_REFRESH_TOKEN_KEY ?? '');
};

export const setToken = (accessToken: string, refresh_token: string, access_expiry: number, refresh_expiry: number) => {
  setCookie(import.meta.env.VITE_ACCESS_TOKEN_KEY ?? '', accessToken, access_expiry);
  setCookie(import.meta.env.VITE_REFRESH_TOKEN_KEY ?? '', refresh_token, refresh_expiry);
};

export const deleteToken = () => (
  eraseCookie(import.meta.env.VITE_ACCESS_TOKEN_KEY ?? ''),
  eraseCookie(import.meta.env.VITE_REFRESH_TOKEN_KEY ?? '')
);
