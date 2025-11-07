import ky from 'ky';

import {CookieNames} from '../constants/cookieNames.js';
import {API_HOST, API_KEY} from '../constants/env.js';
import {Headers} from '../constants/headers.js';
import {getCookie} from './cookie.js';

export const handleFetch = async (options) => {
  let {url, method, body, headers = {}} = options;

  // for local extension development
  const token = await getCookie(CookieNames.AUTH_TOKEN);
  if (!token) {
    return null;
  }

  headers = {
    ...headers,
    [Headers.EXTENSION_AUTH]: token,
    'Content-Type': 'application/json',
    'api-key': API_KEY,
  };

  let urlPostfix = '';
  if (
    (method === 'GET' || method === 'DELETE') &&
    body &&
    Object.keys(body).length !== 0 &&
    Object.values(body).filter((i) => !!i).length
  ) {
    urlPostfix = '?';

    const validKeys = Object.keys(body).filter(
      (i) => body[i] !== '' && typeof body[i] !== 'undefined' && body[i] !== null,
    );

    for (const key of validKeys) {
      const value = body[key];

      if (typeof value === 'object' && value.length) {
        urlPostfix += value.map((i) => `${key}=${encodeURIComponent(i)}`).join('&');
      } else {
        urlPostfix += `${key}=${encodeURIComponent(value)}`;
      }

      urlPostfix += '&';
    }
  }

  const resultUrl = `${API_HOST}${url}${urlPostfix}`;

  const resultBody = method !== 'GET' ? JSON.stringify(body) : undefined;

  try {
    const result = await ky(resultUrl, {
      method,
      headers,
      credentials: 'include',
      timeout: 60_000,
      throwHttpErrors: false,
      body: resultBody,
    });
    const json = await result.json();
    return {...json, status: result.status};
  } catch (e) {
    console.error(e);
    return null;
  }
};
