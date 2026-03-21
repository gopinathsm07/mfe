export function setCookie(name: string, value: string, daysToLive: number) {
  let cookie = name + '=' + encodeURIComponent(value);
  if (typeof daysToLive === 'number') {
    const time = new Date(new Date().setSeconds(new Date().getSeconds() + daysToLive)).toUTCString();
    cookie += '; expires=' + time + ';path=/';

    document.cookie = cookie;
  }
}

export function getCookie(name: string) {
  const cookieArr: Array<string> = document.cookie.split(';') ?? [''];

  for (let i = 0; i < cookieArr.length; i++) {
    const cookiePair = cookieArr[i]?.split('=') ?? [''];
    if (cookiePair[0] && cookiePair[1] && name == cookiePair[0]?.trim()) {
      return decodeURIComponent(cookiePair[1]);
    }
  }
  return null;
}

export function eraseCookie(name: string) {
  document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
}
